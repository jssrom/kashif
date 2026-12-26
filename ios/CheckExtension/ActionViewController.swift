import UIKit
import SwiftUI
import UniformTypeIdentifiers

/// "Check with Kashif" in the iPhone share menu. Select a message (or a screenshot) in any app, share it, and the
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
        loadSharedImage(model) { [weak self] found in
            if !found { self?.loadSharedText { text in DispatchQueue.main.async { model.run(text) } } }
        }
    }

    /// A shared screenshot: its text is read on the phone (PictureReader), then checked. Calls back false when there is none
    private func loadSharedImage(_ model: CheckModel, _ done: @escaping (Bool) -> Void) {
        let providers = (extensionContext?.inputItems as? [NSExtensionItem] ?? []).flatMap { $0.attachments ?? [] }
        guard let p = providers.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.image.identifier) }) else { return done(false) }
        done(true)
        model.reading = true
        p.loadItem(forTypeIdentifier: UTType.image.identifier) { item, _ in
            let image = (item as? UIImage) ?? (item as? URL).flatMap { UIImage(contentsOfFile: $0.path) } ?? (item as? Data).flatMap { UIImage(data: $0) }
            let text = image.map { PictureReader.text(in: $0, language: CheckModel.language()) }
            DispatchQueue.main.async {
                model.reading = false
                switch text {
                case .some(.read(let words)): model.run(words)
                case .some(.languageMissing): model.pictureProblem = .languageMissing
                default: model.pictureProblem = .noText
                }
            }
        }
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
                    } else if model.failed {
                        Text("تعذّر الفحص هنا. افتح تطبيق كاشف والصق الرسالة.\nThe check could not run here. Open the Kashif app and paste the message.")
                    } else if model.reading {
                        ProgressView()
                    } else if let problem = model.pictureProblem {
                        // This phone's own reader does not know every language; the app's reader does
                        Text(problem == .languageMissing
                             ? "قارئ الصور في هذا الآيفون لا يقرأ هذه اللغة. افتح تطبيق كاشف واختر «صورة الشاشة».\nThis iPhone can't read this language in pictures. Open the Kashif app and choose Screenshot."
                             : "لم نجد نصًا واضحًا في الصورة. انسخ نص الرسالة وشاركه.\nNo clear text found in the picture. Copy the message text and share that.")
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
