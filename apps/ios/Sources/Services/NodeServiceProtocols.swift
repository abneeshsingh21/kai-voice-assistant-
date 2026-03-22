import CoreLocation
import Foundation
import KaiKit
import UIKit

protocol CameraServicing: Sendable {
    func listDevices() async -> [CameraController.CameraDeviceInfo]
    func snap(params: KaiCameraSnapParams) async throws -> (format: String, base64: String, width: Int, height: Int)
    func clip(params: KaiCameraClipParams) async throws -> (format: String, base64: String, durationMs: Int, hasAudio: Bool)
}

protocol ScreenRecordingServicing: Sendable {
    func record(
        screenIndex: Int?,
        durationMs: Int?,
        fps: Double?,
        includeAudio: Bool?,
        outPath: String?) async throws -> String
}

@MainActor
protocol LocationServicing: Sendable {
    func authorizationStatus() -> CLAuthorizationStatus
    func accuracyAuthorization() -> CLAccuracyAuthorization
    func ensureAuthorization(mode: KaiLocationMode) async -> CLAuthorizationStatus
    func currentLocation(
        params: KaiLocationGetParams,
        desiredAccuracy: KaiLocationAccuracy,
        maxAgeMs: Int?,
        timeoutMs: Int?) async throws -> CLLocation
    func startLocationUpdates(
        desiredAccuracy: KaiLocationAccuracy,
        significantChangesOnly: Bool) -> AsyncStream<CLLocation>
    func stopLocationUpdates()
    func startMonitoringSignificantLocationChanges(onUpdate: @escaping @Sendable (CLLocation) -> Void)
    func stopMonitoringSignificantLocationChanges()
}

protocol DeviceStatusServicing: Sendable {
    func status() async throws -> KaiDeviceStatusPayload
    func info() -> KaiDeviceInfoPayload
}

protocol PhotosServicing: Sendable {
    func latest(params: KaiPhotosLatestParams) async throws -> KaiPhotosLatestPayload
}

protocol ContactsServicing: Sendable {
    func search(params: KaiContactsSearchParams) async throws -> KaiContactsSearchPayload
    func add(params: KaiContactsAddParams) async throws -> KaiContactsAddPayload
}

protocol CalendarServicing: Sendable {
    func events(params: KaiCalendarEventsParams) async throws -> KaiCalendarEventsPayload
    func add(params: KaiCalendarAddParams) async throws -> KaiCalendarAddPayload
}

protocol RemindersServicing: Sendable {
    func list(params: KaiRemindersListParams) async throws -> KaiRemindersListPayload
    func add(params: KaiRemindersAddParams) async throws -> KaiRemindersAddPayload
}

protocol MotionServicing: Sendable {
    func activities(params: KaiMotionActivityParams) async throws -> KaiMotionActivityPayload
    func pedometer(params: KaiPedometerParams) async throws -> KaiPedometerPayload
}

struct WatchMessagingStatus: Sendable, Equatable {
    var supported: Bool
    var paired: Bool
    var appInstalled: Bool
    var reachable: Bool
    var activationState: String
}

struct WatchNotificationSendResult: Sendable, Equatable {
    var deliveredImmediately: Bool
    var queuedForDelivery: Bool
    var transport: String
}

protocol WatchMessagingServicing: AnyObject, Sendable {
    func status() async -> WatchMessagingStatus
    func sendNotification(
        id: String,
        title: String,
        body: String,
        priority: KaiNotificationPriority?) async throws -> WatchNotificationSendResult
}

extension CameraController: CameraServicing {}
extension ScreenRecordService: ScreenRecordingServicing {}
extension LocationService: LocationServicing {}
