import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  Chip,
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
import { dayKeysForHorizon, formatDayHeading, toDateKey } from '../../lib/dates';
import { colors } from '../../lib/theme';
import type { HorizonDays, TaskItem } from '../../lib/types';

export default function TasksScreen() {
  const {
    data,
    loading,
    locale,
    t,
    setHorizon,
    saveTask,
    removeTask,
    markDone,
    markUndone,
  } = useAppDataContext();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<TaskItem | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(toDateKey());
  const [time, setTime] = useState('');

  const [completeOpen, setCompleteOpen] = useState(false);
  const [completing, setCompleting] = useState<TaskItem | null>(null);
  const [note, setNote] = useState('');

  const horizon = (data?.horizonDays ?? 3) as HorizonDays;
  const dayKeys = useMemo(() => dayKeysForHorizon(horizon), [horizon]);

  const tasksByDay = useMemo(() => {
    const map: Record<string, TaskItem[]> = {};
    for (const key of dayKeys) map[key] = [];
    for (const task of data?.tasks ?? []) {
      if (!map[task.date]) continue;
      map[task.date].push(task);
    }
    for (const key of Object.keys(map)) {
      map[key].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.time && b.time) return a.time.localeCompare(b.time);
        if (a.time) return -1;
        if (b.time) return 1;
        return a.createdAt.localeCompare(b.createdAt);
      });
    }
    return map;
  }, [data?.tasks, dayKeys]);

  function openCreate(forDate = toDateKey()) {
    setEditing(null);
    setTitle('');
    setDate(forDate);
    setTime('');
    setEditorOpen(true);
  }

  function openEdit(task: TaskItem) {
    setEditing(task);
    setTitle(task.title);
    setDate(task.date);
    setTime(task.time ?? '');
    setEditorOpen(true);
  }

  async function onSaveTask() {
    if (!title.trim()) return;
    await saveTask({
      id: editing?.id,
      title,
      date,
      time: time.trim() || undefined,
    });
    setEditorOpen(false);
  }

  function onToggle(task: TaskItem) {
    if (task.completed) {
      void markUndone(task.id);
      return;
    }
    setCompleting(task);
    setNote(task.completionNote || '');
    setCompleteOpen(true);
  }

  async function onSaveCompletion() {
    if (!completing || !note.trim()) return;
    await markDone(completing.id, note);
    setCompleteOpen(false);
    setCompleting(null);
    setNote('');
  }

  function confirmDelete(task: TaskItem) {
    confirmAction(
      t('deleteTaskTitle'),
      task.title,
      () => {
        void removeTask(task.id);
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
            <Title>{t('tasksTitle')}</Title>
            <Subtitle>{t('tasksSubtitle', { n: horizon })}</Subtitle>
          </View>
          <Pressable style={styles.addFab} onPress={() => openCreate()}>
            <Text style={styles.addFabText}>+</Text>
          </Pressable>
        </View>

        <Card style={styles.horizonCard}>
          <Text style={styles.sectionLabel}>{t('horizon')}</Text>
          <View style={styles.chips}>
            {([2, 3, 4] as HorizonDays[]).map((value) => (
              <Chip
                key={value}
                label={t('horizonDays', { n: value })}
                active={horizon === value}
                onPress={() => void setHorizon(value)}
              />
            ))}
          </View>
        </Card>

        {dayKeys.map((day) => (
          <View key={day} style={styles.dayBlock}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayTitle}>{formatDayHeading(day, locale)}</Text>
              <Pressable onPress={() => openCreate(day)} hitSlop={8}>
                <Text style={styles.dayAdd}>{t('add')}</Text>
              </Pressable>
            </View>

            {(tasksByDay[day] ?? []).length === 0 ? (
              <Card>
                <Muted>{t('noTasksDay')}</Muted>
              </Card>
            ) : (
              (tasksByDay[day] ?? []).map((task) => (
                <Card
                  key={task.id}
                  style={[styles.taskCard, task.completed && styles.taskCardDone]}
                >
                  <View style={styles.taskRow}>
                    <Pressable
                      onPress={() => onToggle(task)}
                      style={[styles.check, task.completed && styles.checkDone]}
                      hitSlop={8}
                    >
                      <Text style={[styles.checkMark, task.completed && styles.checkMarkDone]}>
                        {task.completed ? '✓' : ''}
                      </Text>
                    </Pressable>

                    <View style={{ flex: 1, gap: 4 }}>
                      <Text style={[styles.taskTitle, task.completed && styles.taskTitleDone]}>
                        {task.title}
                      </Text>
                      {task.time ? <Text style={styles.taskMeta}>{task.time}</Text> : null}
                      {task.completed && task.completionNote ? (
                        <Text style={styles.doneNote}>
                          {t('howDone', { note: task.completionNote })}
                        </Text>
                      ) : null}
                    </View>
                  </View>

                  <View style={styles.taskActions}>
                    <SecondaryButton label={t('edit')} onPress={() => openEdit(task)} />
                    <SecondaryButton
                      label={t('delete')}
                      danger
                      onPress={() => confirmDelete(task)}
                    />
                  </View>
                </Card>
              ))
            )}
          </View>
        ))}
      </ScrollView>

      <FormModal
        visible={editorOpen}
        title={editing ? t('editTask') : t('newTask')}
        onClose={() => setEditorOpen(false)}
        closeLabel={t('close')}
      >
        <Field placeholder={t('taskName')} value={title} onChangeText={setTitle} autoFocus />
        <Text style={styles.fieldLabel}>{t('dateYmd')}</Text>
        <View style={styles.chips}>
          {dayKeys.map((key) => (
            <Chip
              key={key}
              label={key === toDateKey() ? t('today') : key.slice(5)}
              active={date === key}
              onPress={() => setDate(key)}
            />
          ))}
        </View>
        <Field placeholder={t('timeOptional')} value={time} onChangeText={setTime} />
        <PrimaryButton
          label={t('save')}
          onPress={() => void onSaveTask()}
          disabled={!title.trim()}
        />
      </FormModal>

      <FormModal
        visible={completeOpen}
        title={t('howExactlyDone')}
        onClose={() => setCompleteOpen(false)}
        closeLabel={t('close')}
      >
        {completing ? <Text style={styles.completeTitle}>{completing.title}</Text> : null}
        <Field
          placeholder={t('howDonePlaceholder')}
          value={note}
          onChangeText={setNote}
          multiline
          autoFocus
        />
        <PrimaryButton
          label={t('markDone')}
          onPress={() => void onSaveCompletion()}
          disabled={!note.trim()}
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
  horizonCard: {
    gap: 12,
  },
  sectionLabel: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayBlock: {
    gap: 10,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  dayTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  dayAdd: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 14,
  },
  taskCard: {
    gap: 12,
  },
  taskCardDone: {
    borderColor: colors.accentDim,
    backgroundColor: '#102018',
  },
  taskRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkDone: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkMark: {
    color: colors.muted,
    fontWeight: '800',
    fontSize: 16,
  },
  checkMarkDone: {
    color: '#04140C',
  },
  taskTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  taskTitleDone: {
    color: colors.done,
    textDecorationLine: 'line-through',
  },
  taskMeta: {
    color: colors.muted,
    fontSize: 13,
  },
  doneNote: {
    color: colors.accentMint,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  taskActions: {
    flexDirection: 'row',
    gap: 8,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  completeTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
});
