import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";

export default function TaskComposer({ onAdd }) {
  const [value, setValue] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const title = value.trim();
    if (!title || saving) return;
    setSaving(true);
    setError("");
    try {
      await onAdd(title);
      setValue("");
    } catch (err) {
      setError(err?.message || "Could not add that task. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <form
        onSubmit={submit}
        className="flex items-center gap-2 rounded-[12px] border border-[#E4E4E8] bg-white p-1.5 shadow-[0_1px_2px_rgba(24,24,27,0.04)] transition-shadow focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10"
      >
        <input
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError("");
          }}
          placeholder="Add a task…"
          aria-label="Add a task"
          className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[16px] text-[#18181B] outline-none placeholder:text-[#71717A] md:text-[15px]"
        />
        <button
          type="submit"
          disabled={!value.trim() || saving}
          aria-label="Add task"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#2563EB] text-white transition-all duration-150 hover:bg-[#1d4ed8] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#E4E4E8] disabled:text-[#71717A]"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
        </button>
      </form>
      {error && <p className="mt-2 px-1 text-[13px] text-[#DC2626]">{error}</p>}
    </div>
  );
}