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

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(LocalFiles(), forURLScheme: Self.scheme)
        config.websiteDataStore = .nonPersistent()        // nothing about checked messages is kept
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.allowsBackForwardNavigationGestures = true
        view.isOpaque = false
        view.backgroundColor = .clear
        view.load(URLRequest(url: Self.home))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {
        guard let text = openedText else { return }
        DispatchQueue.main.async { openedText = nil }
        // The page reads #text= and removes it from the address at once (app.js openedWith)
        var allowed = CharacterSet.urlFragmentAllowed
        allowed.remove(charactersIn: "&+#")
        let encoded = text.addingPercentEncoding(withAllowedCharacters: allowed) ?? ""
        view.load(URLRequest(url: URL(string: "kashif-app://app/index.html#text=" + encoded)!))
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { return decisionHandler(.cancel) }
            if url.scheme == KashifWebView.scheme || url.scheme == "about" || url.scheme == "blob" || url.scheme == "data" {
                return decisionHandler(.allow)
            }
            // Other sites and apps (https, mailto, whatsapp…): only when the user tapped a link, and outside the app
            if action.navigationType == .linkActivated, ["https", "mailto", "whatsapp", "tel"].contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
        }

        // target="_blank" links (the "Warn your family" WhatsApp link, GitHub): open outside the app
        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = action.request.url, ["https", "mailto", "whatsapp"].contains(url.scheme ?? "") {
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
