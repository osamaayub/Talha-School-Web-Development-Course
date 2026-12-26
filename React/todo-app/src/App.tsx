import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, Reorder, motion } from "motion/react";
import AddTask from "./components/AddTask";
import DayStack from "./components/DayStack";
import Icon from "./components/Icon";
import TaskRow from "./components/TaskRow";
import {
  DURATIONS,
  LISTS,
  createTask,
  exampleTasks,
  formatMinutes,
  mergeOrder,
  sumMinutes,
  type ListId,
  type Task,
} from "./lib";
import { useStoredState } from "./useStoredState";

type Filter = "all" | "todo" | "done";

const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["todo", "To do"],
  ["done", "Done"],
];

const isTaskList = (value: unknown): value is Task[] =>
  Array.isArray(value) &&
  value.every(
    (task) =>
      task &&
      typeof task.id === "string" &&
      typeof task.title === "string" &&
      Object.hasOwn(LISTS, task.list) &&
      typeof task.done === "boolean" &&
      DURATIONS.includes(task.minutes),
  );

function headline(tasks: Task[]) {
  if (!tasks.length) return "Nothing planned yet";
  const left = sumMinutes(tasks.filter((task) => !task.done));
  return left ? `${formatMinutes(left)} to go` : "All done for today";
}

function emptyMessage(tasks: Task[], filter: Filter) {
  if (!tasks.length)
    return "Add your first task above and watch your day stack up.";
  if (filter === "done") return "Finished tasks will show up here.";
  return "Nothing left to do here.";
}

/** A deleted task and where it was, so it can be put back. */
interface RemovedTask {
  task: Task;
  index: number;
}

export default function App() {
  const [tasks, setTasks] = useStoredState(
    "daystack.tasks",
    exampleTasks,
    isTaskList,
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [removed, setRemoved] = useState<RemovedTask[] | null>(null);
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), 7000);
    return () => clearTimeout(timer);
  }, [removed]);

  const visible = tasks.filter(
    (task) => filter === "all" || task.done === (filter === "done"),
  );
  const doneCount = tasks.filter((task) => task.done).length;

  const updateTask = (id: string, changes: Partial<Task>) =>
    setTasks((all) =>
      all.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    );

  const toggleTask = (id: string) =>
    setTasks((all) =>
      all.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );

  function addTask(title: string, list: ListId, minutes: number) {
    setTasks((all) => [createTask(title, list, minutes), ...all]);
    if (filter === "done") setFilter("all");
  }

  function removeTasks(shouldRemove: (task: Task) => boolean) {
    const gone = tasks
      .map((task, index) => ({ task, index }))
      .filter(({ task }) => shouldRemove(task));
    setRemoved(gone);
    setTasks(tasks.filter((task) => !shouldRemove(task)));
    setActiveId(null);
  }

  // Put tasks back at their old positions, keeping any edits made since.
  function undoRemove() {
    if (!removed) return;
    setTasks((all) => {
      const next = [...all];
      removed.forEach(({ task, index }) => next.splice(index, 0, task));
      return next;
    });
    setRemoved(null);
  }

  function moveTask(id: string, step: number) {
    const from = visible.findIndex((task) => task.id === id);
    const to = from + step;
    if (to < 0 || to >= visible.length) return;
    const next = [...visible];
    next.splice(to, 0, ...next.splice(from, 1));
    setTasks((all) => mergeOrder(all, next));
  }

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("daystack.theme", next ? "dark" : "light");
    } catch {
      // The theme still changes for this visit.
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-8 sm:pt-10">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg text-soft">
              {new Date().toLocaleDateString("en", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h1 className="mt-1 text-5xl leading-none font-bold tracking-tight text-balance sm:text-7xl">
              {headline(tasks)}
            </h1>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface"
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </header>

        <main className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <div className="max-lg:order-2 lg:sticky lg:top-8 lg:self-start">
            <DayStack
              tasks={tasks}
              activeId={activeId}
              onHover={setActiveId}
              onToggle={toggleTask}
            />
          </div>

          <div className="min-w-0">
            <AddTask onAdd={addTask} />

            <div className="mt-6 mb-3 flex flex-wrap items-center justify-between gap-2">
              <div role="group" aria-label="Show tasks" className="flex gap-1">
                {FILTERS.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filter === key}
                    onClick={() => setFilter(key)}
                    className={`relative min-h-10 rounded-full px-4 font-medium ${
                      filter === key ? "text-page" : "text-soft hover:text-ink"
                    }`}
                  >
                    {filter === key && (
                      <motion.span
                        layoutId="filter"
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={() => removeTasks((task) => task.done)}
                  className="min-h-10 rounded-full px-3 text-soft underline underline-offset-4 hover:text-ink"
                >
                  Clear {doneCount} done
                </button>
              )}
            </div>

            <Reorder.Group
              axis="y"
              values={visible}
              onReorder={(next) => setTasks((all) => mergeOrder(all, next))}
              className="relative flex flex-col gap-2"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {visible.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    active={activeId === task.id}
                    onHover={setActiveId}
                    onToggle={toggleTask}
                    onUpdate={updateTask}
                    onDelete={(id) => removeTasks((item) => item.id === id)}
                    onMove={moveTask}
                  />
                ))}
              </AnimatePresence>
            </Reorder.Group>

            {!visible.length && (
              <p className="py-12 text-center text-lg text-soft">
                {emptyMessage(tasks, filter)}
              </p>
            )}
          </div>
        </main>
      </div>

      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-20 flex justify-center"
      >
        <AnimatePresence>
          {removed && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="pointer-events-auto flex items-center gap-4 rounded-2xl bg-ink py-2 pr-2 pl-5 text-page"
            >
              {removed.length === 1
                ? "Task deleted"
                : `${removed.length} tasks deleted`}
              <button
                type="button"
                onClick={undoRemove}
                className="min-h-10 rounded-xl bg-marigold px-4 font-semibold text-navy"
              >
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
