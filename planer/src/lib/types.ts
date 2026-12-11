export type TaskItem = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  completed: boolean;
  completionNote: string;
  createdAt: string;
};

export type ExpenseItem = {
  id: string;
  amount: number;
  title: string;
  date: string; // YYYY-MM-DD
  createdAt: string;
};

export type DiaryEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  text: string;
  createdAt: string;
};

export type HorizonDays = 2 | 3 | 4;

export type AppLocale = 'uk' | 'en';

export type AppData = {
  tasks: TaskItem[];
  expenses: ExpenseItem[];
  diary: DiaryEntry[];
  horizonDays: HorizonDays;
  locale: AppLocale;
};
