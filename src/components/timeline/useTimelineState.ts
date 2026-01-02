"use client";

import { useEffect, useMemo, useState } from "react";
import { SortMode, TimelineCategory, TimelineItem } from "@/types/timeline";
import { PEOPLE_STORAGE_KEY, TIMELINE_STORAGE_KEY } from "./timelineConstants";

// TimelineEditor にあったやつを移植
const DEFAULT_ITEMS: TimelineItem[] = [
  {
    id: "sample-1",
    time: "09:00",
    category: "move",
    title: "羽田空港を出発",
    memo: "モノレールで浜松町へ",
    amount: 0,
    orderIndex: 0,
  },
];

const createEmptyItem = (orderIndex: number): TimelineItem => ({
  id:
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  time: "",
  category: "other",
  title: "",
  memo: "",
  amount: 0,
  orderIndex,
});

const timeToMinutes = (value: string) => {
  if (!value) return Number.MAX_SAFE_INTEGER;
  const [hours, mins] = value.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(mins) || hours < 0 || mins < 0) {
    return Number.MAX_SAFE_INTEGER;
  }
  return hours * 60 + mins;
};

export function useTimelineState() {
  const [items, setItems] = useState<TimelineItem[]>(DEFAULT_ITEMS);
  const [sortMode, setSortMode] = useState<SortMode>("time");
  const [peopleCount, setPeopleCount] = useState<number>(2);

  // load items
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(TIMELINE_STORAGE_KEY);
      if (!stored) return;
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) setItems(parsed as TimelineItem[]);
    } catch {
      // ignore malformed localStorage
    }
  }, []);

  // load people
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(PEOPLE_STORAGE_KEY);
      if (!saved) return;
      const parsed = Number(saved);
      if (!Number.isNaN(parsed) && parsed > 0) setPeopleCount(parsed);
    } catch {
      // ignore malformed localStorage
    }
  }, []);

  // save items
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(TIMELINE_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // save people
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(PEOPLE_STORAGE_KEY, String(peopleCount));
  }, [peopleCount]);

  const sortedItems = useMemo(() => {
    const cloned = [...items];
    if (sortMode === "time") {
      return cloned.sort(
        (a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)
      );
    }
    return cloned.sort((a, b) => a.orderIndex - b.orderIndex);
  }, [items, sortMode]);

  const { categoryTotals, totalAmount, perPersonAmount } = useMemo(() => {
    const totals: Record<TimelineCategory, number> = {
      move: 0,
      meal: 0,
      sight: 0,
      stay: 0,
      activity: 0,
      shopping: 0,
      other: 0,
    };
    let total = 0;

    for (const item of items) {
      totals[item.category] += item.amount || 0;
      total += item.amount || 0;
    }

    const perPerson = peopleCount > 0 ? total / peopleCount : total;
    return {
      categoryTotals: totals,
      totalAmount: total,
      perPersonAmount: perPerson,
    };
  }, [items, peopleCount]);

  const updateItem = (id: string, patch: Partial<TimelineItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = () => {
    setItems((prev) => {
      const nextIndex =
        prev.length > 0
          ? Math.max(...prev.map((item) => item.orderIndex)) + 1
          : 0;
      return [...prev, createEmptyItem(nextIndex)];
    });
  };

  const moveItem = (id: string, direction: "up" | "down") => {
    if (sortMode !== "manual") return;

    setItems((prev) => {
      const ordered = [...prev].sort((a, b) => a.orderIndex - b.orderIndex);
      const currentIndex = ordered.findIndex((item) => item.id === id);
      if (currentIndex === -1) return prev;

      const targetIndex =
        direction === "up" ? currentIndex - 1 : currentIndex + 1;
      if (targetIndex < 0 || targetIndex >= ordered.length) return prev;

      const current = ordered[currentIndex];
      const target = ordered[targetIndex];

      return prev.map((item) => {
        if (item.id === current.id)
          return { ...item, orderIndex: target.orderIndex };
        if (item.id === target.id)
          return { ...item, orderIndex: current.orderIndex };
        return item;
      });
    });
  };

  return {
    items,
    sortedItems,
    sortMode,
    setSortMode,
    peopleCount,
    setPeopleCount,
    categoryTotals,
    totalAmount,
    perPersonAmount,
    updateItem,
    deleteItem,
    addItem,
    moveItem,
  };
}
