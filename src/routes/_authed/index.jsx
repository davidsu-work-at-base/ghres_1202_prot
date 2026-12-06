import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";
import TaskComposer from "@/components/TaskComposer";
import TaskList from "@/components/TaskList";

export default function TasksPage() {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    base44.entities.Task.list({ sort: "-created_date", limit: 200 })
      .then((page) => {
        if (active) setTasks(page.items ?? []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const addTask = async (title) => {
    const created = await base44.entities.Task.create({ title, completed: false });
    setTasks((current) => [created, ...current]);
  };

  const toggleTask = async (task) => {
    const completed = !task.completed;
    setTasks((current) =>
      current.map((item) => (item.id === task.id ? { ...item, completed } : item))
    );
    await base44.entities.Task.update(task.id, { completed });
  };

  const deleteTask = async (task) => {
    setTasks((current) => current.filter((item) => item.id !== task.id));
    await base44.entities.Task.delete(task.id);
  };

  const remaining = tasks.filter((task) => !task.completed).length;

  return (
    <div>
      <header className="sticky top-0 z-20 -mx-4 mb-6 border-b border-[#E4E4E8]/70 bg-[#F9F9FB]/90 px-4 pb-3 pt-5 backdrop-blur sm:-mx-6 sm:px-6 md:static md:mx-0 md:mb-8 md:border-0 md:bg-transparent md:px-0 md:pb-0 md:pt-0 md:backdrop-blur-none">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-[clamp(2.1rem,7vw,2.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#18181B]">
              Planner from GitHub
            </h1>
            {!loading && (
              <span className="mt-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[12px] font-medium text-[#2563EB]">
                {remaining} left
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => logout()}
            aria-label="Sign out"
            className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-[8px] text-[#A1A1AA] transition-colors hover:bg-white hover:text-[#18181B]"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#F9F9FB] via-[#F9F9FB] to-transparent px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:static md:z-auto md:mb-8 md:bg-none md:p-0">
        <div className="mx-auto w-full max-w-[680px] md:max-w-none">
          <TaskComposer onAdd={addTask} />
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="h-[52px] animate-pulse rounded-[12px] border border-[#E4E4E8] bg-white"
            />
          ))}
        </div>
      ) : (
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      )}
    </div>
  );
}