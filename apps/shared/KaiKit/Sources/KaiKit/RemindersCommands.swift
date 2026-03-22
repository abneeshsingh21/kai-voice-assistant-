import Foundation

public enum KaiRemindersCommand: String, Codable, Sendable {
    case list = "reminders.list"
    case add = "reminders.add"
}

public enum KaiReminderStatusFilter: String, Codable, Sendable {
    case incomplete
    case completed
    case all
}

public struct KaiRemindersListParams: Codable, Sendable, Equatable {
    public var status: KaiReminderStatusFilter?
    public var limit: Int?

    public init(status: KaiReminderStatusFilter? = nil, limit: Int? = nil) {
        self.status = status
        self.limit = limit
    }
}

public struct KaiRemindersAddParams: Codable, Sendable, Equatable {
    public var title: String
    public var dueISO: String?
    public var notes: String?
    public var listId: String?
    public var listName: String?

    public init(
        title: String,
        dueISO: String? = nil,
        notes: String? = nil,
        listId: String? = nil,
        listName: String? = nil)
    {
        self.title = title
        self.dueISO = dueISO
        self.notes = notes
        self.listId = listId
        self.listName = listName
    }
}

public struct KaiReminderPayload: Codable, Sendable, Equatable {
    public var identifier: String
    public var title: String
    public var dueISO: String?
    public var completed: Bool
    public var listName: String?

    public init(
        identifier: String,
        title: String,
        dueISO: String? = nil,
        completed: Bool,
        listName: String? = nil)
    {
        self.identifier = identifier
        self.title = title
        self.dueISO = dueISO
        self.completed = completed
        self.listName = listName
    }
}

public struct KaiRemindersListPayload: Codable, Sendable, Equatable {
    public var reminders: [KaiReminderPayload]

    public init(reminders: [KaiReminderPayload]) {
        self.reminders = reminders
    }
}

public struct KaiRemindersAddPayload: Codable, Sendable, Equatable {
    public var reminder: KaiReminderPayload

    public init(reminder: KaiReminderPayload) {
        self.reminder = reminder
    }
}
