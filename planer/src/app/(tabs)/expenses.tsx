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
  const { data, loading, locale, t, saveExpense, removeExpense } = useAppDataContext();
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
    confirmAction(
      t('deleteExpenseTitle'),
      label,
      () => {
        void removeExpense(id);
      },
      { confirm: t('delete'), cancel: t('cancel') }
    );
  }

  if (loading || !data) {
    return (
      <SafeAreaView style={styles.safe}>
        <Muted>{t('loading')}</Muted>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Title>{t('expensesTitle')}</Title>
            <Subtitle>{t('expensesSubtitle')}</Subtitle>
          </View>
          <Pressable style={styles.addFab} onPress={() => setOpen(true)}>
            <Text style={styles.addFabText}>+</Text>
          </Pressable>
        </View>

        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{t('summaryToday')}</Text>
            <Text style={styles.summaryValue}>{formatMoney(todayTotal, locale)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{t('summaryAll')}</Text>
            <Text style={[styles.summaryValue, styles.summaryAccent]}>
              {formatMoney(allTotal, locale)}
            </Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>{t('expenseHistory')}</Text>

        {data.expenses.length === 0 ? (
          <Card>
            <Muted>{t('noExpenses')}</Muted>
          </Card>
        ) : (
          data.expenses.map((expense) => (
            <Card key={expense.id} style={styles.expenseCard}>
              <View style={styles.expenseTop}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.expenseTitle}>{expense.title}</Text>
                  <Text style={styles.expenseDate}>
                    {formatShortDate(expense.date, locale)}
                  </Text>
                </View>
                <Text style={styles.expenseAmount}>
                  {formatMoney(expense.amount, locale)}
                </Text>
              </View>
              <SecondaryButton
                label={t('delete')}
                danger
                onPress={() => confirmDelete(expense.id, expense.title)}
              />
            </Card>
          ))
        )}
      </ScrollView>

      <FormModal
        visible={open}
        title={t('newExpense')}
        onClose={() => setOpen(false)}
        closeLabel={t('close')}
      >
        <Field
          placeholder={t('expenseWhat')}
          value={title}
          onChangeText={setTitle}
          autoFocus
        />
        <Field
          placeholder={t('amountUah')}
          value={amountText}
          onChangeText={setAmountText}
          keyboardType="decimal-pad"
        />
        <Field
          placeholder={t('dateField')}
          value={date}
          onChangeText={setDate}
          autoCapitalize="none"
        />
        <PrimaryButton
          label={t('save')}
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
