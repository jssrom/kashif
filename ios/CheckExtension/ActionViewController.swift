import UIKit
import SwiftUI
import JavaScriptCore
import UniformTypeIdentifiers

/// "Check with Kashif" in the iPhone share menu. Select a message in any app, share it, and the
/// verdict appears here — checked by Kashif's own engine on the phone, with no network at all.
final class ActionViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        let model = CheckModel()
        let host = UIHostingController(rootView: CheckView(model: model) { [weak self] in
            self?.extensionContext?.completeRequest(returningItems: nil)
        })
        addChild(host)
        host.view.frame = view.bounds
        host.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(host.view)
        host.didMove(toParent: self)
        loadSharedText { text in DispatchQueue.main.async { model.run(text) } }
    }

    /// The text (or link) the user shared
    private func loadSharedText(_ done: @escaping (String) -> Void) {
        let providers = (extensionContext?.inputItems as? [NSExtensionItem] ?? []).flatMap { $0.attachments ?? [] }
        if let p = providers.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.plainText.identifier) }) {
            p.loadItem(forTypeIdentifier: UTType.plainText.identifier) { item, _ in
                // Most apps share a String; some share formatted text or raw data
                let text = (item as? String) ?? (item as? NSAttributedString)?.string
                    ?? (item as? Data).flatMap { String(data: $0, encoding: .utf8) }
                done(text ?? "")
            }
        } else if let p = providers.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.url.identifier) }) {
            p.loadItem(forTypeIdentifier: UTType.url.identifier) { item, _ in done((item as? URL)?.absoluteString ?? "") }
        } else {
            done("")
        }
    }
}

/// Runs src/engine.js and src/i18n.js (bundled in the extension) in JavaScriptCore.
final class CheckModel: ObservableObject {
    struct Result { let level: String; let title: String; let detail: String; let reasons: [String] }
    @Published var result: Result? = nil
    @Published var empty = false

    private lazy var context: JSContext? = {
        let ctx = JSContext()
        ctx?.evaluateScript("var self = this;")
        for name in ["engine", "i18n"] {
            guard let url = Bundle.main.url(forResource: name, withExtension: "js"),
                  let src = try? String(contentsOf: url, encoding: .utf8) else { return nil }
            ctx?.evaluateScript(src, withSourceURL: url)
        }
        return ctx
    }()

    func run(_ text: String) {
        let message = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !message.isEmpty, let ctx = context else { empty = true; return }
        let lang = Self.language()
        ctx.setObject(message, forKeyedSubscript: "__msg" as NSString)
        ctx.setObject(lang, forKeyedSubscript: "__lang" as NSString)
        let json = ctx.evaluateScript("""
          (function () {
            var r = Kashif.check(__msg), L = KashifI18n.I18N[__lang] || KashifI18n.I18N.en;
            return JSON.stringify({ level: r.level, title: L.levels[r.level][0], detail: L.levels[r.level][1],
              reasons: r.reasons.filter(function (x) { return x.weight > 0; }).slice(0, 3)
                .map(function (x) { return KashifI18n.reasonText(__lang, x); }) });
          })()
        """)?.toString() ?? "{}"
        guard let data = json.data(using: .utf8),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return }
        result = Result(level: obj["level"] as? String ?? "unclear", title: obj["title"] as? String ?? "",
                        detail: obj["detail"] as? String ?? "", reasons: obj["reasons"] as? [String] ?? [])
    }

    /// The phone's language if Kashif has it, else Arabic
    static func language() -> String {
        for code in Locale.preferredLanguages.map({ String($0.prefix(3)).lowercased() }) {
            let c = code.hasPrefix("fil") ? "tl" : String(code.prefix(2))
            if ["ar", "en", "ur", "hi", "tl", "bn"].contains(c) { return c }
        }
        return "ar"
    }
}

struct CheckView: View {
    @ObservedObject var model: CheckModel
    var close: () -> Void

    private func color(_ level: String) -> Color {
        level == "danger" ? Color(red: 0.78, green: 0.06, blue: 0.18) : level == "suspicious" ? Color(red: 0.6, green: 0.29, blue: 0) : .secondary
    }

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    if let r = model.result {
                        Text(r.title).font(.title2.bold()).foregroundColor(color(r.level))
                        Text(r.detail).font(.body)
                        ForEach(r.reasons, id: \.self) { reason in
                            Label(reason, systemImage: "exclamationmark.triangle").font(.callout)
                        }
                        if r.level == "unclear" {
                            Text("كاشف يبحث عن علامات الاحتيال المعروفة، ولا يستطيع ضمان أن أي رسالة آمنة.\nKashif looks for known scam signs and cannot guarantee that a message is safe.")
                                .font(.footnote).foregroundColor(.secondary)
                        }
                    } else if model.empty {
                        Text("لم يصل نص لفحصه. حدّد نص الرسالة ثم شاركه.\nNo text arrived. Select the message text, then share it.")
                    } else {
                        ProgressView()
                    }
                }
                .padding()
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .navigationTitle("كاشف")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("تم / Done", action: close) } }
        }
    }
}
