import XCTest
import WebKit
@testable import Kashif

/// Runs on a simulator in GitHub Actions. It exists because the share extension once stopped working while every
/// other test passed: the app was only built, never run.
final class ShareExtensionTests: XCTestCase {
    func testScamSharedToKashifIsFlagged() {
        let model = CheckModel()
        model.run("Your account is suspended, send me the code")
        XCTAssertFalse(model.failed)
        XCTAssertEqual(model.result?.level, "danger")
        XCTAssertFalse(model.result?.title.isEmpty ?? true)
        XCTAssertFalse(model.result?.reasons.isEmpty ?? true)
    }

    func testArabicScamAndOrdinaryMessage() {
        let scam = CheckModel(), plain = CheckModel()
        scam.run("بطاقتك موقوفة، حدث بياناتك عبر الرابط http://bank-x.top")
        plain.run("العشاء الليلة عند بيت عمي الساعة 8")
        XCTAssertEqual(scam.result?.level, "danger")
        XCTAssertEqual(plain.result?.level, "unclear")
    }

    func testLinkInsideAGoogleLink() {
        let model = CheckModel()
        model.run("https://www.google.com/url?q=https://verify-bank.top/a")
        XCTAssertEqual(model.result?.level, "danger")
    }

    func testTextInAPictureIsRead() {
        let size = CGSize(width: 900, height: 300)
        let picture = UIGraphicsImageRenderer(size: size).image { ctx in
            UIColor.white.setFill(); ctx.fill(CGRect(origin: .zero, size: size))
            ("Your account is suspended.\nSend me the code now" as NSString)
                .draw(at: CGPoint(x: 30, y: 60), withAttributes: [.font: UIFont.systemFont(ofSize: 54), .foregroundColor: UIColor.black])
        }
        guard case .read(let words) = PictureReader.text(in: picture, language: "en") else { return XCTFail("no text read") }
        XCTAssertTrue(words.lowercased().contains("suspended"), words)
    }
}

final class AppPageTests: XCTestCase {
    /// The page inside the app checks a message, with no network
    func testPageChecksAMessage() async throws {
        let page = await MainActor.run { () -> WKWebView in
            let config = WKWebViewConfiguration()
            config.setURLSchemeHandler(LocalFiles(), forURLScheme: KashifWebView.scheme)
            let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 390, height: 844), configuration: config)
            view.load(URLRequest(url: URL(string: "kashif-app://app/index.html?lang=en#text=send%20me%20the%20code%20you%20received")!))
            return view
        }
        var title = ""
        for _ in 0..<60 where title.isEmpty {
            try await Task.sleep(nanoseconds: 500_000_000)
            title = (try? await page.evaluateJavaScript("document.getElementById('result').hidden ? '' : document.getElementById('vTitle').textContent")) as? String ?? ""
        }
        XCTAssertEqual(title, "Suspicious message")
    }

    func testTextMessageLinksAreAllowed() { XCTAssertTrue(KashifWebView.openable.contains("sms")) }
}
