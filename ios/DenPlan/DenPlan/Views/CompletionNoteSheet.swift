import SwiftUI

struct CompletionNoteSheet: View {
    let taskTitle: String
    @Binding var note: String
    var onSave: () -> Void
    var onCancel: () -> Void

    private var canSave: Bool {
        !note.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Text(taskTitle)
                        .font(.headline)
                } header: {
                    Text("Задача")
                }

                Section {
                    TextField("Наприклад: подзвонив клієнту, надіслав звіт…", text: $note, axis: .vertical)
                        .lineLimit(3...8)
                        .textInputAutocapitalization(.sentences)
                } header: {
                    Text("Як саме виконано?")
                } footer: {
                    Text("Коротко опишіть спосіб виконання. Коментар збережеться разом із задачею.")
                }
            }
            .navigationTitle("Відмітка виконання")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Скасувати", action: onCancel)
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Зберегти") {
                        onSave()
                    }
                    .disabled(!canSave)
                    .fontWeight(.semibold)
                }
            }
        }
        .presentationDetents([.medium, .large])
    }
}

#Preview {
    CompletionNoteSheet(
        taskTitle: "Підготувати звіт",
        note: .constant(""),
        onSave: {},
        onCancel: {}
    )
}
