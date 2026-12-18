import { ExternalLink, Pencil, Trash2, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { JOB_COLUMNS } from '../../constants/status';

export function JobCard({ job, onEdit, onDelete, onMove, onDragStart }) {
  const currentIndex = JOB_COLUMNS.findIndex((c) => c.id === job.status);
  const prevColumn = currentIndex > 0 ? JOB_COLUMNS[currentIndex - 1] : null;
  const nextColumn = currentIndex < JOB_COLUMNS.length - 1 ? JOB_COLUMNS[currentIndex + 1] : null;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, job.id)}
      className="group cursor-grab rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {job.company}
          </span>
          <h3 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
            {job.role}
          </h3>
        </div>
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
          {job.link && (
            <a
              href={job.link}
              target="_blank"
              rel="noreferrer"
              title="Abrir vaga"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
            >
              <ExternalLink size={14} />
            </a>
          )}
          <button
            onClick={() => onEdit(job)}
            title="Editar"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(job)}
            title="Excluir"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {job.notes && (
        <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
          {job.notes}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          <MapPin size={11} />
          {job.model}
        </span>

        <div className="flex items-center gap-1">
          {prevColumn && (
            <button
              onClick={() => onMove(job.id, prevColumn.id)}
              title={`Mover para ${prevColumn.label}`}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ChevronLeft size={15} />
            </button>
          )}
          {nextColumn && (
            <button
              onClick={() => onMove(job.id, nextColumn.id)}
              title={`Mover para ${nextColumn.label}`}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ChevronRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}