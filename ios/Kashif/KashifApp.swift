import SwiftUI

// Kashif for iPhone: the same checker as the website, with every file inside the app.
// Nothing is loaded from the internet, and the message you check never leaves the phone.
@main
struct KashifApp: App {
    @State private var opened: String? = nil

    var body: some Scene {
        WindowGroup {
            KashifWebView(openedText: $opened)
                .ignoresSafeArea(edges: .bottom)
                .background(Color("LaunchBackground"))
                // kashif://check?text=… (used by the iPhone Shortcut) opens the app with a message to check
                .onOpenURL { url in
                    guard url.scheme == "kashif",
                          let item = URLComponents(url: url, resolvingAgainstBaseURL: false)?
                            .queryItems?.first(where: { $0.name == "text" }),
                          let text = item.value, !text.isEmpty else { return }
                    opened = text
                }
        }
    }
}
