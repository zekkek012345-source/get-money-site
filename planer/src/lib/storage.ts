import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppData, AppLocale, DiaryEntry, ExpenseItem, HorizonDays, TaskItem } from './types';
import { toDateKey } from './dates';

const STORAGE_KEY = 'denplan.v1';

const defaultData: AppData = {
  tasks: [],
  expenses: [],
  diary: [],
  horizonDays: 3,
  locale: 'uk',
};

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

async function read(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultData, tasks: [], expenses: [], diary: [] };
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      diary: Array.isArray(parsed.diary) ? parsed.diary : [],
      horizonDays: ([2, 3, 4] as HorizonDays[]).includes(parsed.horizonDays as HorizonDays)
        ? (parsed.horizonDays as HorizonDays)
        : 3,
      locale: parsed.locale === 'en' || parsed.locale === 'uk' ? parsed.locale : 'uk',
    };
  } catch {
    return { ...defaultData, tasks: [], expenses: [], diary: [] };
  }
}

async function write(data: AppData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function loadAppData(): Promise<AppData> {
  return read();
}

export async function setHorizonDays(horizonDays: HorizonDays): Promise<AppData> {
  const data = await read();
  const next = { ...data, horizonDays };
  await write(next);
  return next;
}

export async function setLocale(locale: AppLocale): Promise<AppData> {
  const data = await read();
  const next = { ...data, locale };
  await write(next);
  return next;
}

export async function upsertTask(input: {
  id?: string;
  title: string;
  date: string;
  time?: string;
}): Promise<AppData> {
  const data = await read();
  const title = input.title.trim();
  if (!title) return data;

  if (input.id) {
    data.tasks = data.tasks.map((task) =>
      task.id === input.id
        ? {
            ...task,
            title,
            date: input.date,
            time: input.time?.trim() || undefined,
          }
        : task
    );
  } else {
    const task: TaskItem = {
      id: createId(),
      title,
      date: input.date,
      time: input.time?.trim() || undefined,
      completed: false,
      completionNote: '',
      createdAt: new Date().toISOString(),
    };
    data.tasks = [task, ...data.tasks];
  }

  await write(data);
  return data;
}

export async function deleteTask(id: string): Promise<AppData> {
  const data = await read();
  data.tasks = data.tasks.filter((task) => task.id !== id);
  await write(data);
  return data;
}

export async function completeTask(id: string, completionNote: string): Promise<AppData> {
  const data = await read();
  const note = completionNote.trim();
  data.tasks = data.tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          completed: true,
          completionNote: note,
        }
      : task
  );
  await write(data);
  return data;
}

export async function uncompleteTask(id: string): Promise<AppData> {
  const data = await read();
  data.tasks = data.tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          completed: false,
        }
      : task
  );
  await write(data);
  return data;
}

export async function addExpense(input: {
  amount: number;
  title: string;
  date: string;
}): Promise<AppData> {
  const data = await read();
  const title = input.title.trim();
  if (!title || !(input.amount > 0)) return data;

  const expense: ExpenseItem = {
    id: createId(),
    amount: input.amount,
    title,
    date: input.date,
    createdAt: new Date().toISOString(),
  };
  data.expenses = [expense, ...data.expenses];
  await write(data);
  return data;
}

export async function deleteExpense(id: string): Promise<AppData> {
  const data = await read();
  data.expenses = data.expenses.filter((expense) => expense.id !== id);
  await write(data);
  return data;
}

export async function addDiaryEntry(text: string, date = toDateKey()): Promise<AppData> {
  const data = await read();
  const trimmed = text.trim();
  if (!trimmed) return data;

  const entry: DiaryEntry = {
    id: createId(),
    date,
    text: trimmed,
    createdAt: new Date().toISOString(),
  };
  data.diary = [entry, ...data.diary];
  await write(data);
  return data;
}

export async function deleteDiaryEntry(id: string): Promise<AppData> {
  const data = await read();
  data.diary = data.diary.filter((entry) => entry.id !== id);
  await write(data);
  return data;
}
