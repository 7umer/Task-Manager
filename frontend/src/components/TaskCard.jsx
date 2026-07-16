const priorityStyles = {
  High: 'bg-red-50 text-red-600 border-red-200',
  Medium: 'bg-amber-50 text-amber-600 border-amber-200',
  Low: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};

export default function TaskCard({ task, onToggle, onEdit, onDelete, busy }) {
  const isCompleted = task.status === 'Completed';

  return (
    <div
      className={`group rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow ${
        isCompleted ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task)}
          disabled={busy}
          aria-label="Toggle status"
          className={`mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompleted ? 'bg-brand-600 border-brand-600' : 'border-slate-300 hover:border-brand-500'
          }`}
        >
          {isCompleted && (
            <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-medium text-slate-800 break-words ${isCompleted ? 'line-through' : ''}`}>
              {task.title}
            </h3>
            <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border ${priorityStyles[task.priority]}`}>
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="text-sm text-slate-500 mt-1 break-words">{task.description}</p>
          )}

          <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
            {task.due_date && <span>Due {task.due_date}</span>}
            <span className={isCompleted ? 'text-emerald-500' : 'text-amber-500'}>{task.status}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-end gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="text-xs font-medium px-2.5 py-1 rounded-md text-slate-500 hover:bg-slate-100"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task)}
          className="text-xs font-medium px-2.5 py-1 rounded-md text-red-500 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
