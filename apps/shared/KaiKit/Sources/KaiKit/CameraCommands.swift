import Foundation

public enum KaiCameraCommand: String, Codable, Sendable {
    case list = "camera.list"
    case snap = "camera.snap"
    case clip = "camera.clip"
}

public enum KaiCameraFacing: String, Codable, Sendable {
    case back
    case front
}

public enum KaiCameraImageFormat: String, Codable, Sendable {
    case jpg
    case jpeg
}

public enum KaiCameraVideoFormat: String, Codable, Sendable {
    case mp4
}

public struct KaiCameraSnapParams: Codable, Sendable, Equatable {
    public var facing: KaiCameraFacing?
    public var maxWidth: Int?
    public var quality: Double?
    public var format: KaiCameraImageFormat?
    public var deviceId: String?
    public var delayMs: Int?

    public init(
        facing: KaiCameraFacing? = nil,
        maxWidth: Int? = nil,
        quality: Double? = nil,
        format: KaiCameraImageFormat? = nil,
        deviceId: String? = nil,
        delayMs: Int? = nil)
    {
        self.facing = facing
        self.maxWidth = maxWidth
        self.quality = quality
        self.format = format
        self.deviceId = deviceId
        self.delayMs = delayMs
    }
}

public struct KaiCameraClipParams: Codable, Sendable, Equatable {
    public var facing: KaiCameraFacing?
    public var durationMs: Int?
    public var includeAudio: Bool?
    public var format: KaiCameraVideoFormat?
    public var deviceId: String?

    public init(
        facing: KaiCameraFacing? = nil,
        durationMs: Int? = nil,
        includeAudio: Bool? = nil,
        format: KaiCameraVideoFormat? = nil,
        deviceId: String? = nil)
    {
        self.facing = facing
        self.durationMs = durationMs
        self.includeAudio = includeAudio
        self.format = format
        self.deviceId = deviceId
    }
}
