import SwiftUI
import SwiftData

struct ExpensesView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \ExpenseEntry.createdAt, order: .reverse) private var expenses: [ExpenseEntry]

    @State private var showAddExpense = false

    private var calendar: Calendar { .current }

    private var todayTotal: Double {
        expenses
            .filter { calendar.isDateInToday($0.date) }
            .reduce(0) { $0 + $1.amount }
    }

    private var allTimeTotal: Double {
        expenses.reduce(0) { $0 + $1.amount }
    }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    SummaryRow(
                        title: "Сьогодні",
                        amount: todayTotal,
                        systemImage: "sun.max"
                    )
                    SummaryRow(
                        title: "За весь період",
                        amount: allTimeTotal,
                        systemImage: "chart.bar"
                    )
                } header: {
                    Text("Підсумок")
                }

                Section {
                    if expenses.isEmpty {
                        Text("Поки немає записів про витрати")
                            .foregroundStyle(.secondary)
                    } else {
                        ForEach(expenses) { expense in
                            ExpenseRowView(expense: expense)
                        }
                        .onDelete(perform: deleteExpenses)
                    }
                } header: {
                    Text("Останні записи")
                }
            }
            .navigationTitle("Лічильник коштів")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        showAddExpense = true
                    } label: {
                        Image(systemName: "plus")
                    }
                    .accessibilityLabel("Додати витрату")
                }
            }
            .sheet(isPresented: $showAddExpense) {
                AddExpenseView()
            }
        }
    }

    private func deleteExpenses(at offsets: IndexSet) {
        for index in offsets {
            modelContext.delete(expenses[index])
        }
    }
}

private struct SummaryRow: View {
    let title: String
    let amount: Double
    let systemImage: String

    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: systemImage)
                .font(.title3)
                .foregroundStyle(Color("AccentGreen"))
                .frame(width: 28)

            Text(title)
                .font(.body)

            Spacer()

            Text(amount, format: .currency(code: "UAH"))
                .font(.body.weight(.semibold).monospacedDigit())
                .environment(\.locale, Locale(identifier: "uk_UA"))
        }
        .padding(.vertical, 2)
    }
}

private struct ExpenseRowView: View {
    let expense: ExpenseEntry

    var body: some View {
        HStack(alignment: .top) {
            VStack(alignment: .leading, spacing: 4) {
                Text(expense.title)
                    .font(.body.weight(.medium))

                Text(expense.date, format: .dateTime.day().month().year())
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .environment(\.locale, Locale(identifier: "uk_UA"))
            }

            Spacer()

            Text(expense.amount, format: .currency(code: "UAH"))
                .font(.body.weight(.semibold).monospacedDigit())
                .environment(\.locale, Locale(identifier: "uk_UA"))
        }
        .padding(.vertical, 2)
    }
}

#Preview {
    ExpensesView()
        .modelContainer(for: ExpenseEntry.self, inMemory: true)
}
