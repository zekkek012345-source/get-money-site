import { useCallback, useEffect, useMemo, useState } from 'react';
import { translate, type Locale } from '../lib/i18n';
import type { AppData, AppLocale, HorizonDays } from '../lib/types';
import * as storage from '../lib/storage';

export function useAppData() {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    storage.loadAppData().then((loaded) => {
      if (!active) return;
      setData(loaded);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const refresh = useCallback(async (next: AppData) => {
    setData(next);
  }, []);

  const locale: Locale = data?.locale ?? 'uk';

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars),
    [locale]
  );

  const setHorizon = useCallback(
    async (horizonDays: HorizonDays) => {
      refresh(await storage.setHorizonDays(horizonDays));
    },
    [refresh]
  );

  const setLocale = useCallback(
    async (nextLocale: AppLocale) => {
      refresh(await storage.setLocale(nextLocale));
    },
    [refresh]
  );

  const saveTask = useCallback(
    async (input: { id?: string; title: string; date: string; time?: string }) => {
      refresh(await storage.upsertTask(input));
    },
    [refresh]
  );

  const removeTask = useCallback(
    async (id: string) => {
      refresh(await storage.deleteTask(id));
    },
    [refresh]
  );

  const markDone = useCallback(
    async (id: string, note: string) => {
      refresh(await storage.completeTask(id, note));
    },
    [refresh]
  );

  const markUndone = useCallback(
    async (id: string) => {
      refresh(await storage.uncompleteTask(id));
    },
    [refresh]
  );

  const saveExpense = useCallback(
    async (input: { amount: number; title: string; date: string }) => {
      refresh(await storage.addExpense(input));
    },
    [refresh]
  );

  const removeExpense = useCallback(
    async (id: string) => {
      refresh(await storage.deleteExpense(id));
    },
    [refresh]
  );

  const saveDiary = useCallback(
    async (text: string) => {
      refresh(await storage.addDiaryEntry(text));
    },
    [refresh]
  );

  const removeDiary = useCallback(
    async (id: string) => {
      refresh(await storage.deleteDiaryEntry(id));
    },
    [refresh]
  );

  return useMemo(
    () => ({
      data,
      loading,
      locale,
      t,
      setHorizon,
      setLocale,
      saveTask,
      removeTask,
      markDone,
      markUndone,
      saveExpense,
      removeExpense,
      saveDiary,
      removeDiary,
    }),
    [
      data,
      loading,
      locale,
      t,
      setHorizon,
      setLocale,
      saveTask,
      removeTask,
      markDone,
      markUndone,
      saveExpense,
      removeExpense,
      saveDiary,
      removeDiary,
    ]
  );
}
