import SwiftUI

struct TaskRowView: View {
    @Bindable var task: TaskItem
    var onToggle: () -> Void

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Button(action: onToggle) {
                Image(systemName: task.isCompleted ? "checkmark.circle.fill" : "circle")
                    .font(.title2)
                    .foregroundStyle(task.isCompleted ? Color("AccentGreen") : .secondary)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(task.isCompleted ? "Позначити як невиконану" : "Позначити як виконану")

            VStack(alignment: .leading, spacing: 4) {
                Text(task.title)
                    .font(.body.weight(.medium))
                    .strikethrough(task.isCompleted, color: .secondary)
                    .foregroundStyle(task.isCompleted ? .secondary : .primary)

                if task.hasTime {
                    Text(task.timeOfDay, style: .time)
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }

                if task.isCompleted, !task.completionNote.isEmpty {
                    Text("Як виконано: \(task.completionNote)")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                        .padding(.top, 2)
                }
            }

            Spacer(minLength: 0)
        }
        .padding(.vertical, 4)
    }
}
