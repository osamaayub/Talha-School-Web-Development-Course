export type ListId = "work" | "home" | "health" | "personal";

export interface List {
  name: string;
  bg: string;
  border: string;
  tint: string;
}

export interface Task {
  id: string;
  title: string;
  list: ListId;
  minutes: number;
  done: boolean;
}

// Full class names are written out so Tailwind can find them.
export const LISTS: Record<ListId, List> = {
  work: {
    name: "Work",
    bg: "bg-tomato",
    border: "border-tomato",
    tint: "bg-tomato/25",
  },
  home: {
    name: "Home",
    bg: "bg-marigold",
    border: "border-marigold",
    tint: "bg-marigold/25",
  },
  health: {
    name: "Health",
    bg: "bg-leaf",
    border: "border-leaf",
    tint: "bg-leaf/25",
  },
  personal: {
    name: "Personal",
    bg: "bg-iris",
    border: "border-iris",
    tint: "bg-iris/25",
  },
};

export const DURATIONS: readonly number[] = [15, 30, 60, 120];

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  // Non-breaking spaces keep each number with its unit.
  if (!hours) return `${minutes}\u00a0min`;
  return minutes
    ? `${hours}\u00a0h\u00a0${minutes}\u00a0min`
    : `${hours}\u00a0h`;
}

export const sumMinutes = (tasks: Task[]): number =>
  tasks.reduce((total, task) => total + task.minutes, 0);

export function createTask(
  title: string,
  list: ListId,
  minutes: number,
  done = false,
): Task {
  // randomUUID is missing on plain-http pages, so build an id by hand.
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return { id, title, list, minutes, done };
}

export const exampleTasks = (): Task[] => [
  createTask("Go for a run before breakfast", "health", 30, true),
  createTask("Finish the slides for Monday", "work", 120),
  createTask("Fix the dripping kitchen tap", "home", 60),
  createTask("Call Grandma", "personal", 30),
  createTask("Reply to the electrician", "home", 15),
];

/** Apply a new order to the visible tasks, leaving hidden ones where they are. */
export function mergeOrder(all: Task[], visible: Task[]): Task[] {
  const ids = new Set(visible.map((task) => task.id));
  let next = 0;
  return all.map((task) =>
    ids.has(task.id) ? (visible[next++] ?? task) : task,
  );
}
