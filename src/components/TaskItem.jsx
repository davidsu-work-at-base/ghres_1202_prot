import { Check, Trash2 } from "lucide-react";

export default function TaskItem({ task, onToggle, onDelete }) {
  const done = Boolean(task.completed);

  return (
    <div className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[#FAFAFC]">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
        onClick={() => onToggle(task)}
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border transition-all duration-200 ${
          done
            ? "border-[#2563EB] bg-[#2563EB]"
            : "border-[#C9C9D1] bg-white hover:border-[#2563EB]"
        }`}
      >
        <Check
          className={`h-3.5 w-3.5 text-white transition-all duration-200 ${
            done ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
          strokeWidth={3}
        />
      </button>

      <button
        type="button"
        onClick={() => onToggle(task)}
        className="relative min-w-0 flex-1 text-left text-[15px] leading-6 text-[#18181B] outline-none"
      >
        <span className={done ? "text-[#71717A]" : ""}>{task.title}</span>
        <span
          aria-hidden="true"
          className={`absolute left-0 top-1/2 h-px w-full origin-left bg-[#71717A] transition-transform duration-200 ${
            done ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </button>

      <button
        type="button"
        onClick={() => onDelete(task)}
        aria-label={`Delete "${task.title}"`}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-[#A1A1AA] opacity-100 transition-all duration-150 hover:bg-[#FEF2F2] hover:text-[#DC2626] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}