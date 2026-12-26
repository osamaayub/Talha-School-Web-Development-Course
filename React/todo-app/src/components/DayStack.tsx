import { AnimatePresence, motion } from "motion/react";
import { LISTS, formatMinutes, sumMinutes, type Task } from "../lib";

const DAY = 8 * 60;

interface DayStackProps {
  tasks: Task[];
  activeId: string | null;
  onHover: (id: string | null) => void;
  onToggle: (id: string) => void;
}

/** The day as a stack of blocks: height is time, solid colour is done. */
export default function DayStack({
  tasks,
  activeId,
  onHover,
  onToggle,
}: DayStackProps) {
  const planned = sumMinutes(tasks);
  const scale = Math.max(DAY, planned);
  // Done blocks settle at the bottom, so the solid part reads as progress.
  const ordered = [...tasks].sort((a, b) => Number(a.done) - Number(b.done));

  return (
    <section aria-label="Your day as a stack">
      <div className="flex h-80 flex-col justify-end rounded-3xl border-2 border-dashed border-line p-2 lg:h-[clamp(20rem,100dvh-17rem,32rem)]">
        {planned < DAY && (
          <p className="m-auto px-4 text-center text-soft">
            {formatMinutes(DAY - planned)} free
          </p>
        )}
        <AnimatePresence initial={false}>
          {ordered.map((task) => {
            const list = LISTS[task.list];
            const share = (task.minutes / scale) * 100;
            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: -60 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                style={{ height: `${share}%` }}
                className="min-h-0 shrink-0 py-px"
              >
                <button
                  type="button"
                  aria-pressed={task.done}
                  aria-label={`${task.title}, ${formatMinutes(task.minutes)}`}
                  title={task.title}
                  onClick={() => onToggle(task.id)}
                  onPointerEnter={() => onHover(task.id)}
                  onPointerLeave={() => onHover(null)}
                  onFocus={() => onHover(task.id)}
                  onBlur={() => onHover(null)}
                  className={`flex size-full items-center overflow-hidden rounded-lg border-2 px-3 text-left leading-none transition-colors ${list.border} ${
                    task.done ? `${list.bg} text-navy` : `${list.tint} text-ink`
                  } ${activeId === task.id ? "outline-3 outline-ink" : ""}`}
                >
                  {share >= 6 && (
                    <span
                      className={`truncate font-medium ${share >= 10 ? "py-0.5 text-sm" : "text-xs leading-none"}`}
                    >
                      {task.title}
                    </span>
                  )}
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-soft">
        {planned > DAY
          ? `${formatMinutes(planned - DAY)} more than an 8-hour day. Something may have to wait.`
          : "The full height is an 8-hour day. Select a block to finish it."}
      </p>
    </section>
  );
}
