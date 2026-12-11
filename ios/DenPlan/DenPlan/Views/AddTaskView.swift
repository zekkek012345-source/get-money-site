import SwiftUI
import SwiftData

struct AddTaskView: View {
    @Environment(\.modelContext) private var modelContext
    @Environment(\.dismiss) private var dismiss

    let horizonDays: Int

    @State private var title = ""
    @State private var date = Date()
    @State private var hasTime = false
    @State private var timeOfDay = Date()

    private var today: Date {
        Calendar.current.startOfDay(for: Date())
    }

    private var maxDate: Date {
        Calendar.current.date(byAdding: .day, value: horizonDays, to: today) ?? today
    }

    private var canSave: Bool {
        !title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        NavigationStack {
            Form {
                Section("Задача") {
                    TextField("Назва задачі", text: $title)
                        .textInputAutocapitalization(.sentences)

                    DatePicker(
                        "Дата",
                        selection: $date,
                        in: today...maxDate,
                        displayedComponents: .date
                    )
                    .environment(\.locale, Locale(identifier: "uk_UA"))
                }

                Section {
                    Toggle("Вказати час", isOn: $hasTime)
                    if hasTime {
                        DatePicker(
                            "Час",
                            selection: $timeOfDay,
                            displayedComponents: .hourAndMinute
                        )
                        .environment(\.locale, Locale(identifier: "uk_UA"))
                    }
                } footer: {
                    Text("Час необовʼязковий. Статус виконання та нотатку «як виконано» можна додати пізніше.")
                }
            }
            .navigationTitle("Нова задача")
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
        let trimmed = title.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        let task = TaskItem(
            title: trimmed,
            date: date,
            hasTime: hasTime,
            timeOfDay: timeOfDay
        )
        modelContext.insert(task)
        dismiss()
    }
}

#Preview {
    AddTaskView(horizonDays: 3)
        .modelContainer(for: TaskItem.self, inMemory: true)
}
