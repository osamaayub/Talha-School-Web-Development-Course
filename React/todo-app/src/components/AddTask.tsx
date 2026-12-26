import { useRef, useState, type SubmitEvent } from "react";
import Icon from "./Icon";
import { DURATIONS, LISTS, formatMinutes, type ListId } from "../lib";

interface Option<T> {
  value: T;
  label: string;
  dot?: string;
}

interface ChoicesProps<T> {
  legend: string;
  name: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

function Choices<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: ChoicesProps<T>) {
  return (
    <fieldset className="flex flex-wrap items-center gap-1.5">
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-2 border-transparent px-3 text-soft hover:text-ink has-checked:border-ink has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.dot && <span className={`size-3 rounded-sm ${option.dot}`} />}
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

const listOptions = (Object.keys(LISTS) as ListId[]).map((value) => ({
  value,
  label: LISTS[value].name,
  dot: LISTS[value].bg,
}));
const durationOptions = DURATIONS.map((value) => ({
  value,
  label: formatMinutes(value),
}));

interface AddTaskProps {
  onAdd: (title: string, list: ListId, minutes: number) => void;
}

export default function AddTask({ onAdd }: AddTaskProps) {
  const [title, setTitle] = useState("");
  const [list, setList] = useState<ListId>("work");
  const [minutes, setMinutes] = useState(30);
  const input = useRef<HTMLInputElement>(null);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (trimmed) {
      onAdd(trimmed, list, minutes);
      setTitle("");
    }
    input.current?.focus();
  }

  return (
    <form onSubmit={submit} className="relative rounded-3xl bg-surface p-3">
      <div className="flex gap-2">
        <input
          ref={input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={140}
          aria-label="New task"
          placeholder="What needs doing?"
          className="min-w-0 flex-1 rounded-2xl px-3 py-3 text-xl placeholder:text-soft focus-visible:outline-offset-0"
        />
        <button
          type="submit"
          className="flex items-center gap-2 rounded-2xl bg-ink px-5 text-lg font-semibold text-page transition-transform active:scale-95"
        >
          <Icon name="plus" />
          <span className="max-sm:sr-only">Add task</span>
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
        <Choices
          legend="List"
          name="list"
          options={listOptions}
          value={list}
          onChange={setList}
        />
        <Choices
          legend="Time needed"
          name="minutes"
          options={durationOptions}
          value={minutes}
          onChange={setMinutes}
        />
      </div>
    </form>
  );
}
