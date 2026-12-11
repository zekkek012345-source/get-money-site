import SwiftUI
import SwiftData

struct TasksView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \TaskItem.date) private var allTasks: [TaskItem]

    @AppStorage("taskHorizonDays") private var horizonDays = 3
    @State private var showAddTask = false
    @State private var taskPendingNote: TaskItem?
    @State private var draftNote = ""

    private var calendar: Calendar { .current }

    private var dayStarts: [Date] {
        let today = calendar.startOfDay(for: Date())
        return (0...horizonDays).compactMap { offset in
            calendar.date(byAdding: .day, value: offset, to: today)
        }
    }

    private func tasks(for day: Date) -> [TaskItem] {
        allTasks
            .filter { calendar.isDate($0.date, inSameDayAs: day) }
            .sorted { lhs, rhs in
                if lhs.isCompleted != rhs.isCompleted {
                    return !lhs.isCompleted && rhs.isCompleted
                }
                if lhs.hasTime != rhs.hasTime {
                    return lhs.hasTime && !rhs.hasTime
                }
                if lhs.hasTime && rhs.hasTime {
                    return lhs.timeOfDay < rhs.timeOfDay
                }
                return lhs.createdAt < rhs.createdAt
            }
    }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    Picker("Горизонт", selection: $horizonDays) {
                        Text("Сьогодні + 2 дні").tag(2)
                        Text("Сьогодні + 3 дні").tag(3)
                        Text("Сьогодні + 4 дні").tag(4)
                    }
                    .pickerStyle(.menu)
                } header: {
                    Text("Планування")
                } footer: {
                    Text("Оберіть, на скільки днів уперед показувати задачі.")
                }

                ForEach(dayStarts, id: \.self) { day in
                    let dayTasks = tasks(for: day)
                    Section {
                        if dayTasks.isEmpty {
                            Text("Немає задач")
                                .foregroundStyle(.secondary)
                        } else {
                            ForEach(dayTasks) { task in
                                TaskRowView(task: task) {
                                    toggleCompletion(task)
                                }
                            }
                            .onDelete { indexSet in
                                deleteTasks(dayTasks, at: indexSet)
                            }
                        }
                    } header: {
                        Text(dayHeader(for: day))
                    }
                }
            }
            .navigationTitle("Планер задач")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        showAddTask = true
                    } label: {
                        Image(systemName: "plus")
                    }
                    .accessibilityLabel("Додати задачу")
                }
            }
            .sheet(isPresented: $showAddTask) {
                AddTaskView(horizonDays: horizonDays)
            }
            .sheet(item: $taskPendingNote) { task in
                CompletionNoteSheet(
                    taskTitle: task.title,
                    note: $draftNote,
                    onSave: {
                        task.isCompleted = true
                        task.completionNote = draftNote.trimmingCharacters(in: .whitespacesAndNewlines)
                        taskPendingNote = nil
                        draftNote = ""
                    },
                    onCancel: {
                        taskPendingNote = nil
                        draftNote = ""
                    }
                )
            }
        }
    }

    private func dayHeader(for day: Date) -> String {
        if calendar.isDateInToday(day) {
            return "Сьогодні · \(formattedDate(day))"
        }
        if calendar.isDateInTomorrow(day) {
            return "Завтра · \(formattedDate(day))"
        }
        return formattedDate(day).capitalized
    }

    private func formattedDate(_ date: Date) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "uk_UA")
        formatter.dateFormat = "EEEE, d MMMM"
        return formatter.string(from: date)
    }

    private func toggleCompletion(_ task: TaskItem) {
        if task.isCompleted {
            task.isCompleted = false
            return
        }
        draftNote = task.completionNote
        taskPendingNote = task
    }

    private func deleteTasks(_ tasks: [TaskItem], at offsets: IndexSet) {
        for index in offsets {
            modelContext.delete(tasks[index])
        }
    }
}

#Preview {
    TasksView()
        .modelContainer(for: TaskItem.self, inMemory: true)
}
