import UIKit
import Vision

/// Reads the text in a screenshot with the iPhone's own reader (Vision). It runs on the phone; nothing is sent.
enum PictureReader {
    enum Outcome: Equatable { case read(String), noText, languageMissing }

    /// Vision's names for Kashif's languages. Which of them this iPhone knows depends on its iOS version, so it is asked
    private static let codes = ["ar": ["ar-SA", "ars-SA"], "en": ["en-US"], "ur": ["ur-PK"], "hi": ["hi-IN"], "tl": ["en-US"], "bn": ["bn-BD", "bn-IN"]]

    static func text(in image: UIImage, language: String) -> Outcome {
        guard let picture = image.cgImage else { return .noText }
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        let known = (try? request.supportedRecognitionLanguages()) ?? ["en-US"]
        let wanted = (codes[language] ?? []).filter { known.contains($0) }
        // Without the reader's language, an English message can still be read; anything else would come out as noise
        request.recognitionLanguages = wanted + (wanted.contains("en-US") ? [] : ["en-US"])
        let handler = VNImageRequestHandler(cgImage: picture, orientation: orientation(of: image), options: [:])
        guard (try? handler.perform([request])) != nil else { return .noText }
        let lines = (request.results ?? []).compactMap { $0.topCandidates(1).first }.filter { $0.confidence > 0.3 }.map(\.string)
        let words = lines.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
        if words.count >= 6 { return .read(words) }
        return wanted.isEmpty ? .languageMissing : .noText
    }

    private static func orientation(of image: UIImage) -> CGImagePropertyOrientation {
        switch image.imageOrientation {
        case .down: return .down
        case .left: return .left
        case .right: return .right
        case .upMirrored: return .upMirrored
        case .downMirrored: return .downMirrored
        case .leftMirrored: return .leftMirrored
        case .rightMirrored: return .rightMirrored
        default: return .up
        }
    }
}
