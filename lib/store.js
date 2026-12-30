"use client";
import { useSyncExternalStore } from "react";

const seed = {
  classInfo: { subject: "Maths", teacher: "Ms. Rawat", time: "Today, 5:00 PM", link: "https://meet.google.com/", live: false },
  schedule: [{ id: 1, subject: "English", teacher: "Mr. Bhandari", time: "Tue & Thu, 4:30 PM" }],
  lessons: [
    { id: 1, title: "Fractions & Decimals", material: "Notes PDF, 12 pages", published: true },
    { id: 2, title: "Indian Geography", material: "Notes PDF, 8 pages", published: true },
  ],
  tests: [{ id: 1, title: "Fractions & Decimals", launched: true, questions: [
    { type: "objective", q: "What is 3/4 as a decimal?", options: ["0.34", "0.75", "0.43", "0.70"], a: 1 },
  ] }],
  doubts: [],
  courses: [{ id: 1, school: "The Doon School", name: "Doon Entrance Prep" }],
  fees: [{ id: 1, student: "Aarohi", course: "Doon Entrance Prep", amount: 45000, status: "Pending" }],
  leads: [{ id: 1, name: "Parent of Ishaan", phone: "98xxxxxx12", status: "New" }],
};

const KEY = "ba-data";
let state = seed;
let loaded = false;
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  if (!loaded) {
    loaded = true;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) state = { ...seed, ...JSON.parse(saved) };
    } catch {}
    listeners.forEach((f) => f());
  }
  return () => listeners.delete(listener);
}

export function save(key, change) {
  state = { ...state, [key]: change(state[key]) };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach((f) => f());
}

export const useStore = () => useSyncExternalStore(subscribe, () => state, () => seed);
export const add = (key, item) => save(key, (list) => [...list, { id: Date.now(), ...item }]);
export const edit = (key, id, patch) => save(key, (list) => list.map((x) => (x.id === id ? { ...x, ...patch } : x)));
export const remove = (key, id) => save(key, (list) => list.filter((x) => x.id !== id));