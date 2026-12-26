import { useRef, useState, type KeyboardEvent } from "react";
import { Reorder, motion, useDragControls } from "motion/react";
import Icon from "./Icon";
import { DURATIONS, LISTS, formatMinutes, type Task } from "../lib";

const iconButton =
  "grid size-10 shrink-0 place-items-center rounded-xl text-soft hover:bg-page hover:text-ink";

interface TaskRowProps {
  task: Task;
  active: boolean;
  onHover: (id: string | null) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, changes: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, step: number) => void;
}

export default function TaskRow({
  task,
  active,
  onHover,
  onToggle,
  onUpdate,
  onDelete,
  onMove,
}: TaskRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const cancelled = useRef(false);
  const editButton = useRef<HTMLButtonElement>(null);
  const controls = useDragControls();
  const list = LISTS[task.list];

  function startEditing() {
    cancelled.current = false;
    setDraft(task.title);
    setEditing(true);
  }

  // Runs on blur, which Enter and Escape also trigger.
  function finishEditing() {
    const title = draft.trim();
    if (!cancelled.current && title) onUpdate(task.id, { title });
    setEditing(false);
  }

  function handleEditKey(event: KeyboardEvent) {
    if (event.key !== "Enter" && event.key !== "Escape") return;
    event.preventDefault();
    cancelled.current = event.key === "Escape";
    editButton.current?.focus();
  }

  function handleGripKey(event: KeyboardEvent) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    onMove(task.id, event.key === "ArrowUp" ? -1 : 1);
  }

  function cycleDuration() {
    const next = (DURATIONS.indexOf(task.minutes) + 1) % DURATIONS.length;
    onUpdate(task.id, { minutes: DURATIONS[next] ?? 30 });
  }

  return (
    <Reorder.Item
      value={task}
      dragListener={false}
      dragControls={controls}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      whileDrag={{ scale: 1.02, zIndex: 10 }}
      onPointerEnter={() => onHover(task.id)}
      onPointerLeave={() => onHover(null)}
      className={`relative flex flex-wrap items-center gap-1 rounded-2xl bg-surface py-2 pr-2 pl-1 ${
        active ? "ring-3 ring-ink" : ""
      }`}
    >
      <button
        type="button"
        aria-label={`Move ${task.title}. Use the up and down arrow keys.`}
        onPointerDown={(event) => controls.start(event)}
        onKeyDown={handleGripKey}
        className="grid h-10 w-7 shrink-0 cursor-grab touch-none place-items-center rounded-lg text-soft active:cursor-grabbing"
      >
        <Icon name="grip" />
      </button>

      <button
        type="button"
        role="checkbox"
        aria-checked={task.done}
        aria-label={task.title}
        onClick={() => onToggle(task.id)}
        className="grid size-10 shrink-0 place-items-center rounded-xl"
      >
        <motion.span
          animate={{ scale: task.done ? [1, 1.3, 1] : 1 }}
          transition={{ duration: 0.3 }}
          className={`grid size-7 place-items-center rounded-lg border-3 text-navy transition-colors ${list.border} ${
            task.done ? list.bg : ""
          }`}
        >
          {task.done && <Icon name="check" className="size-4" />}
        </motion.span>
      </button>

      <div className="min-w-0 flex-1 px-1 max-sm:basis-[calc(100%-5rem)]">
        {editing ? (
          <input
            autoFocus
            value={draft}
            maxLength={140}
            aria-label="Task name"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleEditKey}
            onBlur={finishEditing}
            className="w-full rounded-lg bg-page px-2 py-1 text-lg"
          />
        ) : (
          <p
            onDoubleClick={startEditing}
            className={`text-lg leading-snug wrap-anywhere ${
              task.done ? "text-soft line-through" : ""
            }`}
          >
            {task.title}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1 max-sm:w-full max-sm:pl-17">
        <button
          type="button"
          onClick={cycleDuration}
          aria-label={`${formatMinutes(task.minutes)}. Change time needed for ${task.title}`}
          title="Change time needed"
          className="min-h-10 shrink-0 rounded-xl px-2 max-sm:mr-auto whitespace-nowrap text-soft tabular-nums hover:bg-page hover:text-ink"
        >
          {formatMinutes(task.minutes)}
        </button>
        <button
          ref={editButton}
          type="button"
          onClick={startEditing}
          aria-label={`Rename ${task.title}`}
          title="Rename"
          className={iconButton}
        >
          <Icon name="edit" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
          title="Delete"
          className={iconButton}
        >
          <Icon name="trash" />
        </button>
      </div>
    </Reorder.Item>
  );
}
