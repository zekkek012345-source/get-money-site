import Foundation
import SwiftData

@Model
final class ExpenseEntry {
    var id: UUID
    var amount: Double
    /// Що купив / на що витратив.
    var title: String
    var date: Date
    var createdAt: Date

    init(amount: Double, title: String, date: Date = Date()) {
        self.id = UUID()
        self.amount = amount
        self.title = title
        self.date = Calendar.current.startOfDay(for: date)
        self.createdAt = Date()
    }
}
