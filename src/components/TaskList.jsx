import TaskItem from "@/components/TaskItem";

function Group({ label, tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return null;

  return (
    <section className="mb-7">
      <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
        {label}
        <span className="ml-2 font-medium text-[#A1A1AA]">{tasks.length}</span>
      </h2>
      <div className="divide-y divide-[#F0F0F3] overflow-hidden rounded-[12px] border border-[#E4E4E8] bg-white">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}

export default function TaskList({ tasks, onToggle, onDelete }) {
  const pending = tasks.filter((task) => !task.completed);
  const completed = tasks.filter((task) => task.completed);

  if (tasks.length === 0) {
    return (
      <div className="rounded-[12px] border border-dashed border-[#E4E4E8] bg-white/60 px-6 py-14 text-center">
        <p className="text-[15px] font-medium text-[#18181B]">Nothing on the list yet</p>
        <p className="mt-1 text-[14px] text-[#71717A]">
          Add your first task above and it will show up here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Group label="Pending" tasks={pending} onToggle={onToggle} onDelete={onDelete} />
      <Group label="Completed" tasks={completed} onToggle={onToggle} onDelete={onDelete} />
    </div>
  );
}