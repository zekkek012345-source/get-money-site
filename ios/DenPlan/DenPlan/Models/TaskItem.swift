import Foundation
import SwiftData

@Model
final class TaskItem {
    var id: UUID
    var title: String
    var date: Date
    /// Якщо true — у задачі є конкретний час (поле `timeOfDay`).
    var hasTime: Bool
    var timeOfDay: Date
    var isCompleted: Bool
    /// Як саме виконано задачу (заповнюється при позначці «виконано»).
    var completionNote: String
    var createdAt: Date

    init(
        title: String,
        date: Date,
        hasTime: Bool = false,
        timeOfDay: Date = Date(),
        isCompleted: Bool = false,
        completionNote: String = ""
    ) {
        self.id = UUID()
        self.title = title
        self.date = Calendar.current.startOfDay(for: date)
        self.hasTime = hasTime
        self.timeOfDay = timeOfDay
        self.isCompleted = isCompleted
        self.completionNote = completionNote
        self.createdAt = Date()
    }
}
