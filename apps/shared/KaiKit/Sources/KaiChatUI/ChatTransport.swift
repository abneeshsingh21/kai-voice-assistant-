import Foundation

public enum KaiChatTransportEvent: Sendable {
    case health(ok: Bool)
    case tick
    case chat(KaiChatEventPayload)
    case agent(KaiAgentEventPayload)
    case seqGap
}

public protocol KaiChatTransport: Sendable {
    func requestHistory(sessionKey: String) async throws -> KaiChatHistoryPayload
    func sendMessage(
        sessionKey: String,
        message: String,
        thinking: String,
        idempotencyKey: String,
        attachments: [KaiChatAttachmentPayload]) async throws -> KaiChatSendResponse

    func abortRun(sessionKey: String, runId: String) async throws
    func listSessions(limit: Int?) async throws -> KaiChatSessionsListResponse

    func requestHealth(timeoutMs: Int) async throws -> Bool
    func events() -> AsyncStream<KaiChatTransportEvent>

    func setActiveSessionKey(_ sessionKey: String) async throws
}

extension KaiChatTransport {
    public func setActiveSessionKey(_: String) async throws {}

    public func abortRun(sessionKey _: String, runId _: String) async throws {
        throw NSError(
            domain: "KaiChatTransport",
            code: 0,
            userInfo: [NSLocalizedDescriptionKey: "chat.abort not supported by this transport"])
    }

    public func listSessions(limit _: Int?) async throws -> KaiChatSessionsListResponse {
        throw NSError(
            domain: "KaiChatTransport",
            code: 0,
            userInfo: [NSLocalizedDescriptionKey: "sessions.list not supported by this transport"])
    }
}
