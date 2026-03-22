import Foundation

public enum KaiDeviceCommand: String, Codable, Sendable {
    case status = "device.status"
    case info = "device.info"
}

public enum KaiBatteryState: String, Codable, Sendable {
    case unknown
    case unplugged
    case charging
    case full
}

public enum KaiThermalState: String, Codable, Sendable {
    case nominal
    case fair
    case serious
    case critical
}

public enum KaiNetworkPathStatus: String, Codable, Sendable {
    case satisfied
    case unsatisfied
    case requiresConnection
}

public enum KaiNetworkInterfaceType: String, Codable, Sendable {
    case wifi
    case cellular
    case wired
    case other
}

public struct KaiBatteryStatusPayload: Codable, Sendable, Equatable {
    public var level: Double?
    public var state: KaiBatteryState
    public var lowPowerModeEnabled: Bool

    public init(level: Double?, state: KaiBatteryState, lowPowerModeEnabled: Bool) {
        self.level = level
        self.state = state
        self.lowPowerModeEnabled = lowPowerModeEnabled
    }
}

public struct KaiThermalStatusPayload: Codable, Sendable, Equatable {
    public var state: KaiThermalState

    public init(state: KaiThermalState) {
        self.state = state
    }
}

public struct KaiStorageStatusPayload: Codable, Sendable, Equatable {
    public var totalBytes: Int64
    public var freeBytes: Int64
    public var usedBytes: Int64

    public init(totalBytes: Int64, freeBytes: Int64, usedBytes: Int64) {
        self.totalBytes = totalBytes
        self.freeBytes = freeBytes
        self.usedBytes = usedBytes
    }
}

public struct KaiNetworkStatusPayload: Codable, Sendable, Equatable {
    public var status: KaiNetworkPathStatus
    public var isExpensive: Bool
    public var isConstrained: Bool
    public var interfaces: [KaiNetworkInterfaceType]

    public init(
        status: KaiNetworkPathStatus,
        isExpensive: Bool,
        isConstrained: Bool,
        interfaces: [KaiNetworkInterfaceType])
    {
        self.status = status
        self.isExpensive = isExpensive
        self.isConstrained = isConstrained
        self.interfaces = interfaces
    }
}

public struct KaiDeviceStatusPayload: Codable, Sendable, Equatable {
    public var battery: KaiBatteryStatusPayload
    public var thermal: KaiThermalStatusPayload
    public var storage: KaiStorageStatusPayload
    public var network: KaiNetworkStatusPayload
    public var uptimeSeconds: Double

    public init(
        battery: KaiBatteryStatusPayload,
        thermal: KaiThermalStatusPayload,
        storage: KaiStorageStatusPayload,
        network: KaiNetworkStatusPayload,
        uptimeSeconds: Double)
    {
        self.battery = battery
        self.thermal = thermal
        self.storage = storage
        self.network = network
        self.uptimeSeconds = uptimeSeconds
    }
}

public struct KaiDeviceInfoPayload: Codable, Sendable, Equatable {
    public var deviceName: String
    public var modelIdentifier: String
    public var systemName: String
    public var systemVersion: String
    public var appVersion: String
    public var appBuild: String
    public var locale: String

    public init(
        deviceName: String,
        modelIdentifier: String,
        systemName: String,
        systemVersion: String,
        appVersion: String,
        appBuild: String,
        locale: String)
    {
        self.deviceName = deviceName
        self.modelIdentifier = modelIdentifier
        self.systemName = systemName
        self.systemVersion = systemVersion
        self.appVersion = appVersion
        self.appBuild = appBuild
        self.locale = locale
    }
}
