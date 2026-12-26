import Combine
import Foundation
import JavaScriptCore

/// Runs Kashif's engine (src/, bundled in the extension) in JavaScriptCore.
final class CheckModel: ObservableObject {
    struct Result { let level: String; let title: String; let detail: String; let reasons: [String] }
    @Published var result: Result? = nil
    @Published var empty = false
    @Published var failed = false
    @Published var reading = false
    enum PictureProblem { case noText, languageMissing }
    @Published var pictureProblem: PictureProblem? = nil

    /// The engine's files in src/, in the order the page loads them. tests/audit5.test.js checks this list against the engine
    static let scripts = ["engine/text", "engine/rules", "engine/links", "engine/advice", "engine/phones", "engine/chat", "engine/model", "engine", "i18n"]

    private lazy var context: JSContext? = {
        let ctx = JSContext()
        ctx?.evaluateScript("var self = this;")
        guard let folder = Bundle(for: CheckModel.self).resourceURL?.appendingPathComponent("src", isDirectory: true) else { return nil }
        for name in Self.scripts {
            let url = folder.appendingPathComponent(name + ".js")
            guard let src = try? String(contentsOf: url, encoding: .utf8) else { return nil }
            ctx?.evaluateScript(src, withSourceURL: url)
        }
        // A part that did not load must not look like "no result": the view says the check did not run
        guard let kashif = ctx?.objectForKeyedSubscript("Kashif"), kashif.isObject else { return nil }
        return ctx
    }()

    func run(_ text: String) {
        let message = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !message.isEmpty else { empty = true; return }
        guard let ctx = context else { failed = true; return }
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
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any], obj["level"] != nil else { failed = true; return }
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
