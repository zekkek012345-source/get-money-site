export type Locale = 'uk' | 'en';

type Dict = Record<string, string>;

const uk: Dict = {
  tabTasks: 'Задачі',
  tabExpenses: 'Витрати',
  tabDiary: 'Щоденник',
  tabMore: 'Ще',

  tasksTitle: 'Планер задач',
  tasksSubtitle: 'Сьогодні і ще {n} дн. вперед',
  horizon: 'Горизонт планування',
  horizonDays: '+{n} дні',
  add: 'Додати',
  noTasksDay: 'Немає задач на цей день',
  howDone: 'Як виконано: {note}',
  edit: 'Змінити',
  delete: 'Видалити',
  deleteTaskTitle: 'Видалити задачу?',
  newTask: 'Нова задача',
  editTask: 'Редагувати задачу',
  taskName: 'Назва задачі',
  dateYmd: 'Дата (РРРР-ММ-ДД)',
  today: 'Сьогодні',
  timeOptional: 'Час (необовʼязково), напр. 14:30',
  save: 'Зберегти',
  howExactlyDone: 'Як саме виконано?',
  howDonePlaceholder: 'Наприклад: подзвонив клієнту, надіслав звіт…',
  markDone: 'Позначити виконаною',
  close: 'Закрити',
  loading: 'Завантаження…',
  cancel: 'Скасувати',

  expensesTitle: 'Лічильник коштів',
  expensesSubtitle: 'Витрати зберігаються на цьому пристрої',
  summaryToday: 'Сьогодні',
  summaryAll: 'За весь період',
  expenseHistory: 'Історія витрат',
  noExpenses: 'Поки немає записів. Додайте першу витрату.',
  deleteExpenseTitle: 'Видалити витрату?',
  newExpense: 'Нова витрата',
  expenseWhat: 'Що купив / на що витратив',
  amountUah: 'Сума, грн',
  dateField: 'Дата (РРРР-ММ-ДД)',

  diaryTitle: 'Щоденник',
  diarySubtitle: 'Нотатки окремо від задач і витрат',
  diaryTodayBanner: 'Сьогодні',
  diaryAddToday: 'Запис на сьогодні',
  diaryTodaySection: 'Записи за сьогодні',
  diaryEmptyToday: 'Ще немає нотаток на сьогодні. Додайте перший запис.',
  diaryEarlier: 'Раніше',
  deleteEntryTitle: 'Видалити запис?',
  deleteEntryBody: 'Цю дію не можна скасувати.',
  diaryModalTitle: 'Запис у щоденник',
  diaryDateToday: 'Дата: сьогодні ({date})',
  diaryPlaceholder: 'Що важливо записати…',

  moreTitle: 'Ще',
  moreSubtitle: 'Огляд, налаштування та версія',
  overviewTitle: 'Загальний огляд',
  overviewIntro: 'ДеньПлан допомагає планувати день, фіксувати витрати і вести короткі нотатки — усе локально на пристрої.',
  overviewTasks: 'Планер задач на сьогодні та 2–4 дні вперед, з відмітками виконання та коментарями «як виконано».',
  overviewExpenses: 'Лічильник витрат із сумою, описом, датою, історією та підсумками.',
  overviewDiary: 'Щоденник для особистих записів окремо від задач і покупок.',
  overviewOffline: 'Дані зберігаються лише на вашому пристрої (офлайн).',

  settingsTitle: 'Налаштування',
  settingsLanguage: 'Мова інтерфейсу',
  langUk: 'Українська',
  langEn: 'English',
  settingsHint: 'Мова застосовується одразу. Дані задач і витрат не змінюються.',

  versionTitle: 'Про застосунок',
  versionLabel: 'Версія',
  buildLabel: 'Збірка',
  platformLabel: 'Платформа',
  appNameLabel: 'Назва',
};

const en: Dict = {
  tabTasks: 'Tasks',
  tabExpenses: 'Expenses',
  tabDiary: 'Diary',
  tabMore: 'More',

  tasksTitle: 'Task planner',
  tasksSubtitle: 'Today and {n} days ahead',
  horizon: 'Planning horizon',
  horizonDays: '+{n} days',
  add: 'Add',
  noTasksDay: 'No tasks for this day',
  howDone: 'How done: {note}',
  edit: 'Edit',
  delete: 'Delete',
  deleteTaskTitle: 'Delete task?',
  newTask: 'New task',
  editTask: 'Edit task',
  taskName: 'Task title',
  dateYmd: 'Date (YYYY-MM-DD)',
  today: 'Today',
  timeOptional: 'Time (optional), e.g. 14:30',
  save: 'Save',
  howExactlyDone: 'How was it done?',
  howDonePlaceholder: 'E.g. called the client, sent the report…',
  markDone: 'Mark as done',
  close: 'Close',
  loading: 'Loading…',
  cancel: 'Cancel',

  expensesTitle: 'Expense tracker',
  expensesSubtitle: 'Expenses stay on this device',
  summaryToday: 'Today',
  summaryAll: 'All time',
  expenseHistory: 'Expense history',
  noExpenses: 'No entries yet. Add your first expense.',
  deleteExpenseTitle: 'Delete expense?',
  newExpense: 'New expense',
  expenseWhat: 'What you bought / spent on',
  amountUah: 'Amount, UAH',
  dateField: 'Date (YYYY-MM-DD)',

  diaryTitle: 'Diary',
  diarySubtitle: 'Notes separate from tasks and expenses',
  diaryTodayBanner: 'Today',
  diaryAddToday: 'Entry for today',
  diaryTodaySection: 'Today’s entries',
  diaryEmptyToday: 'No notes for today yet. Add the first one.',
  diaryEarlier: 'Earlier',
  deleteEntryTitle: 'Delete entry?',
  deleteEntryBody: 'This cannot be undone.',
  diaryModalTitle: 'Diary entry',
  diaryDateToday: 'Date: today ({date})',
  diaryPlaceholder: 'What matters to note…',

  moreTitle: 'More',
  moreSubtitle: 'Overview, settings, and version',
  overviewTitle: 'Overview',
  overviewIntro: 'DenPlan helps you plan the day, track spending, and keep short notes — all locally on your device.',
  overviewTasks: 'Task planner for today and 2–4 days ahead, with completion marks and “how done” comments.',
  overviewExpenses: 'Expense tracker with amount, description, date, history, and totals.',
  overviewDiary: 'Diary for personal notes separate from tasks and purchases.',
  overviewOffline: 'Data stays only on your device (offline).',

  settingsTitle: 'Settings',
  settingsLanguage: 'Interface language',
  langUk: 'Українська',
  langEn: 'English',
  settingsHint: 'Language applies immediately. Your tasks and expenses stay unchanged.',

  versionTitle: 'About',
  versionLabel: 'Version',
  buildLabel: 'Build',
  platformLabel: 'Platform',
  appNameLabel: 'Name',
};

const catalogs: Record<Locale, Dict> = { uk, en };

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const template = catalogs[locale][key] ?? catalogs.uk[key] ?? key;
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template
  );
}

export const LOCALE_OPTIONS: { id: Locale; labelKey: string }[] = [
  { id: 'uk', labelKey: 'langUk' },
  { id: 'en', labelKey: 'langEn' },
];
