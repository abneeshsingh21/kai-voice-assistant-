import Foundation

public enum KaiPhotosCommand: String, Codable, Sendable {
    case latest = "photos.latest"
}

public struct KaiPhotosLatestParams: Codable, Sendable, Equatable {
    public var limit: Int?
    public var maxWidth: Int?
    public var quality: Double?

    public init(limit: Int? = nil, maxWidth: Int? = nil, quality: Double? = nil) {
        self.limit = limit
        self.maxWidth = maxWidth
        self.quality = quality
    }
}

public struct KaiPhotoPayload: Codable, Sendable, Equatable {
    public var format: String
    public var base64: String
    public var width: Int
    public var height: Int
    public var createdAt: String?

    public init(format: String, base64: String, width: Int, height: Int, createdAt: String? = nil) {
        self.format = format
        self.base64 = base64
        self.width = width
        self.height = height
        self.createdAt = createdAt
    }
}

public struct KaiPhotosLatestPayload: Codable, Sendable, Equatable {
    public var photos: [KaiPhotoPayload]

    public init(photos: [KaiPhotoPayload]) {
        self.photos = photos
    }
}
