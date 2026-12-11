import SwiftUI

struct ContentView: View {
    var body: some View {
        TabView {
            TasksView()
                .tabItem {
                    Label("Задачі", systemImage: "checklist")
                }

            ExpensesView()
                .tabItem {
                    Label("Витрати", systemImage: "banknote")
                }
        }
        .tint(Color("AccentGreen"))
    }
}

#Preview {
    ContentView()
        .modelContainer(for: [TaskItem.self, ExpenseEntry.self], inMemory: true)
}
