import SwiftUI
import SwiftData

struct AddExpenseView: View {
    @Environment(\.modelContext) private var modelContext
    @Environment(\.dismiss) private var dismiss

    @State private var title = ""
    @State private var amountText = ""
    @State private var date = Date()

    private var parsedAmount: Double? {
        let normalized = amountText
            .replacingOccurrences(of: ",", with: ".")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        guard let value = Double(normalized), value > 0 else { return nil }
        return value
    }

    private var canSave: Bool {
        parsedAmount != nil
            && !title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        NavigationStack {
            Form {
                Section("Витрата") {
                    TextField("Що купив / на що витратив", text: $title)
                        .textInputAutocapitalization(.sentences)

                    TextField("Сума, грн", text: $amountText)
                        .keyboardType(.decimalPad)

                    DatePicker(
                        "Дата",
                        selection: $date,
                        displayedComponents: .date
                    )
                    .environment(\.locale, Locale(identifier: "uk_UA"))
                }
            }
            .navigationTitle("Нова витрата")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Скасувати") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Зберегти") { save() }
                        .disabled(!canSave)
                        .fontWeight(.semibold)
                }
            }
        }
    }

    private func save() {
        guard let amount = parsedAmount else { return }
        let trimmed = title.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        let entry = ExpenseEntry(amount: amount, title: trimmed, date: date)
        modelContext.insert(entry)
        dismiss()
    }
}

#Preview {
    AddExpenseView()
        .modelContainer(for: ExpenseEntry.self, inMemory: true)
}
