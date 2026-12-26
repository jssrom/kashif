import SwiftUI
import WebKit
import UniformTypeIdentifiers

/// Shows Kashif's page from files inside the app, through a private "kashif-app://" address.
/// - No request ever goes to the internet: only kashif-app:// is loaded in the view.
/// - Links to other sites (GitHub, a bank's site) open in Safari, never inside the app.
struct KashifWebView: UIViewRepresentable {
    @Binding var openedText: String?

    static let scheme = "kashif-app"
    static let home = URL(string: "kashif-app://app/index.html")!

    func makeCoordinator() -> Coordinator { Coordinator() }

    /// Links to these open outside the app: websites, mail, WhatsApp, a call, a text message (330330 in Saudi Arabia)
    static let openable = ["https", "mailto", "whatsapp", "tel", "sms"]
    /// The language the person chose. The page's own storage is off (nothing is kept), so the app remembers this one thing
    static let languageKey = "kashif-lang"
    static func homeURL() -> URL {
        guard let lang = UserDefaults.standard.string(forKey: languageKey), ["ar", "en", "ur", "hi", "tl", "bn"].contains(lang) else { return home }
        return URL(string: home.absoluteString + "?lang=" + lang)!
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(context.coordinator, name: "kashifLang")
        config.setURLSchemeHandler(LocalFiles(), forURLScheme: Self.scheme)
        config.websiteDataStore = .nonPersistent()        // nothing about checked messages is kept
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.allowsBackForwardNavigationGestures = true
        view.isOpaque = false
        view.backgroundColor = .clear
        view.load(URLRequest(url: Self.homeURL()))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {
        guard let text = openedText else { return }
        DispatchQueue.main.async { openedText = nil }
        // The page reads #text= and removes it from the address at once (app.js openedWith)
        var allowed = CharacterSet.urlFragmentAllowed
        allowed.remove(charactersIn: "&+#")
        let encoded = text.addingPercentEncoding(withAllowedCharacters: allowed) ?? ""
        view.load(URLRequest(url: URL(string: Self.homeURL().absoluteString + "#text=" + encoded)!))
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "kashifLang", let lang = message.body as? String, lang.count == 2 { UserDefaults.standard.set(lang, forKey: KashifWebView.languageKey) }
        }

        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { return decisionHandler(.cancel) }
            if url.scheme == KashifWebView.scheme || url.scheme == "about" || url.scheme == "blob" || url.scheme == "data" {
                return decisionHandler(.allow)
            }
            // Other sites and apps (https, mailto, whatsapp…): only when the user tapped a link, and outside the app
            if action.navigationType == .linkActivated, KashifWebView.openable.contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
        }

        // target="_blank" links (the "Warn your family" WhatsApp link, GitHub): open outside the app
        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = action.request.url, KashifWebView.openable.contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
            }
            return nil
        }
    }
}

/// Serves the files in the app's "web" folder for kashif-app://app/<path>.
final class LocalFiles: NSObject, WKURLSchemeHandler {
    private let root = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path.removingPercentEncoding ?? url.path
        if path.isEmpty || path.hasSuffix("/") { path += "index.html" }
        let file = root.appendingPathComponent(path).standardizedFileURL
        guard file.path.hasPrefix(root.standardizedFileURL.path + "/"),
              let data = try? Data(contentsOf: file) else {
            task.didReceive(HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!)
            task.didFinish()
            return
        }
        let type = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? Self.mime(file.pathExtension)
        let headers = ["Content-Type": type, "Content-Length": String(data.count), "Cache-Control": "no-store"]
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    private static func mime(_ ext: String) -> String {
        switch ext.lowercased() {
        case "js": return "text/javascript"
        case "wasm": return "application/wasm"
        case "webmanifest": return "application/manifest+json"
        case "gz": return "application/gzip"
        default: return "application/octet-stream"
        }
    }
}
