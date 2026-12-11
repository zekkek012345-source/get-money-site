import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  Field,
  FormModal,
  Muted,
  PrimaryButton,
  SecondaryButton,
  Subtitle,
  Title,
} from '../../components/ui';
import { useAppDataContext } from '../../context/AppDataContext';
import { confirmAction } from '../../lib/confirm';
import { formatMoney, formatShortDate, toDateKey } from '../../lib/dates';
import { colors } from '../../lib/theme';

export default function ExpensesScreen() {
  const { data, loading, saveExpense, removeExpense } = useAppDataContext();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amountText, setAmountText] = useState('');
  const [date, setDate] = useState(toDateKey());

  const today = toDateKey();

  const todayTotal = useMemo(
    () => (data?.expenses ?? []).filter((e) => e.date === today).reduce((sum, e) => sum + e.amount, 0),
    [data?.expenses, today]
  );

  const allTotal = useMemo(
    () => (data?.expenses ?? []).reduce((sum, e) => sum + e.amount, 0),
    [data?.expenses]
  );

  function parseAmount(value: string): number | null {
    const normalized = value.replace(',', '.').trim();
    const amount = Number(normalized);
    if (!Number.isFinite(amount) || amount <= 0) return null;
    return amount;
  }

  async function onSave() {
    const amount = parseAmount(amountText);
    if (!amount || !title.trim()) return;
    await saveExpense({ amount, title, date });
    setOpen(false);
    setTitle('');
    setAmountText('');
    setDate(toDateKey());
  }

  function confirmDelete(id: string, label: string) {
    confirmAction('Видалити витрату?', label, () => {
      void removeExpense(id);
    });
  }

  if (loading || !data) {
    return (
      <SafeAreaView style={styles.safe}>
        <Muted>Завантаження…</Muted>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Title>Лічильник коштів</Title>
            <Subtitle>Витрати зберігаються на цьому пристрої</Subtitle>
          </View>
          <Pressable style={styles.addFab} onPress={() => setOpen(true)}>
            <Text style={styles.addFabText}>+</Text>
          </Pressable>
        </View>

        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Сьогодні</Text>
            <Text style={styles.summaryValue}>{formatMoney(todayTotal)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>За весь період</Text>
            <Text style={[styles.summaryValue, styles.summaryAccent]}>{formatMoney(allTotal)}</Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Історія витрат</Text>

        {data.expenses.length === 0 ? (
          <Card>
            <Muted>Поки немає записів. Додайте першу витрату.</Muted>
          </Card>
        ) : (
          data.expenses.map((expense) => (
            <Card key={expense.id} style={styles.expenseCard}>
              <View style={styles.expenseTop}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.expenseTitle}>{expense.title}</Text>
                  <Text style={styles.expenseDate}>{formatShortDate(expense.date)}</Text>
                </View>
                <Text style={styles.expenseAmount}>{formatMoney(expense.amount)}</Text>
              </View>
              <SecondaryButton
                label="Видалити"
                danger
                onPress={() => confirmDelete(expense.id, expense.title)}
              />
            </Card>
          ))
        )}
      </ScrollView>

      <FormModal visible={open} title="Нова витрата" onClose={() => setOpen(false)}>
        <Field
          placeholder="Що купив / на що витратив"
          value={title}
          onChangeText={setTitle}
          autoFocus
        />
        <Field
          placeholder="Сума, грн"
          value={amountText}
          onChangeText={setAmountText}
          keyboardType="decimal-pad"
        />
        <Field
          placeholder="Дата (РРРР-ММ-ДД)"
          value={date}
          onChangeText={setDate}
          autoCapitalize="none"
        />
        <PrimaryButton
          label="Зберегти"
          onPress={() => void onSave()}
          disabled={!title.trim() || !parseAmount(amountText)}
        />
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addFab: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addFabText: {
    color: '#04140C',
    fontSize: 28,
    fontWeight: '700',
    marginTop: -2,
  },
  summaryCard: {
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '600',
  },
  summaryValue: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  summaryAccent: {
    color: colors.accent,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  expenseCard: {
    gap: 12,
  },
  expenseTop: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  expenseTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  expenseDate: {
    color: colors.muted,
    fontSize: 13,
  },
  expenseAmount: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
