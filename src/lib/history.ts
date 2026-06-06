import { set, get, update } from "idb-keyval";

export interface HistoryItem {
  id: string;
  name: string;
  date: number;
  objData: string; // The raw .obj string
  vertexCount: number;
  faceCount: number;
}

const HISTORY_KEY = "r3f_studio_history";

export async function saveToHistory(item: Omit<HistoryItem, "id" | "date">) {
  const newItem: HistoryItem = {
    ...item,
    id: crypto.randomUUID(),
    date: Date.now(),
  };

  await update(HISTORY_KEY, (oldItems: HistoryItem[] = []) => {
    return [newItem, ...oldItems].slice(0, 10); // Keep last 10 models
  });

  return newItem;
}

export async function getHistory(): Promise<HistoryItem[]> {
  const items = await get<HistoryItem[]>(HISTORY_KEY);
  return items || [];
}

export async function deleteFromHistory(id: string) {
  await update(HISTORY_KEY, (oldItems: HistoryItem[] = []) => {
    return oldItems.filter((item) => item.id !== id);
  });
}
