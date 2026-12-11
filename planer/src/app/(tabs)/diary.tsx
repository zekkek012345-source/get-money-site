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
import { formatDayHeading, formatShortDate, formatTimeLabel, toDateKey } from '../../lib/dates';
import { colors } from '../../lib/theme';

export default function DiaryScreen() {
  const { data, loading, saveDiary, removeDiary } = useAppDataContext();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const today = toDateKey();

  const sorted = useMemo(() => {
    return [...(data?.diary ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [data?.diary]);

  const todayEntries = sorted.filter((entry) => entry.date === today);
  const earlier = sorted.filter((entry) => entry.date !== today);

  async function onSave() {
    if (!text.trim()) return;
    await saveDiary(text);
    setText('');
    setOpen(false);
  }

  function confirmDelete(id: string) {
    confirmAction('Видалити запис?', 'Цю дію не можна скасувати.', () => {
      void removeDiary(id);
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
            <Title>Щоденник</Title>
            <Subtitle>Нотатки окремо від задач і витрат</Subtitle>
          </View>
          <Pressable style={styles.addFab} onPress={() => setOpen(true)}>
            <Text style={styles.addFabText}>+</Text>
          </Pressable>
        </View>

        <Card style={styles.todayBanner}>
          <Text style={styles.todayLabel}>Сьогодні</Text>
          <Text style={styles.todayDate}>{formatDayHeading(today)}</Text>
          <PrimaryButton label="Запис на сьогодні" onPress={() => setOpen(true)} />
        </Card>

        <Text style={styles.sectionTitle}>Записи за сьогодні</Text>
        {todayEntries.length === 0 ? (
          <Card>
            <Muted>Ще немає нотаток на сьогодні. Додайте перший запис.</Muted>
          </Card>
        ) : (
          todayEntries.map((entry) => (
            <Card key={entry.id} style={styles.entryCard}>
              <Text style={styles.entryMeta}>{formatTimeLabel(entry.createdAt)}</Text>
              <Text style={styles.entryText}>{entry.text}</Text>
              <SecondaryButton label="Видалити" danger onPress={() => confirmDelete(entry.id)} />
            </Card>
          ))
        )}

        {earlier.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Раніше</Text>
            {earlier.map((entry) => (
              <Card key={entry.id} style={styles.entryCard}>
                <Text style={styles.entryMeta}>
                  {formatShortDate(entry.date)} · {formatTimeLabel(entry.createdAt)}
                </Text>
                <Text style={styles.entryText}>{entry.text}</Text>
                <SecondaryButton label="Видалити" danger onPress={() => confirmDelete(entry.id)} />
              </Card>
            ))}
          </>
        ) : null}
      </ScrollView>

      <FormModal visible={open} title="Запис у щоденник" onClose={() => setOpen(false)}>
        <Muted>Дата: сьогодні ({today})</Muted>
        <Field
          placeholder="Що важливо записати…"
          value={text}
          onChangeText={setText}
          multiline
          autoFocus
        />
        <PrimaryButton label="Зберегти" onPress={() => void onSave()} disabled={!text.trim()} />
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
  todayBanner: {
    gap: 10,
  },
  todayLabel: {
    color: colors.accentOlive,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  todayDate: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  entryCard: {
    gap: 10,
  },
  entryMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  entryText: {
    color: colors.ink,
    fontSize: 16,
    lineHeight: 22,
  },
});
