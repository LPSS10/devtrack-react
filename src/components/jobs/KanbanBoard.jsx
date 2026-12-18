import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { JOB_COLUMNS, WORK_MODELS } from '../../constants/status';
import { JobCard } from './JobCard';

export function KanbanBoard({ jobs, onAddClick, onEditJob, onDeleteJob, onMoveJob }) {
  const [search, setSearch] = useState('');
  const [modelFilter, setModelFilter] = useState('all');
  const [dragOverCol, setDragOverCol] = useState(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());
    const matchesModel = modelFilter === 'all' || job.model === modelFilter;
    return matchesSearch && matchesModel;
  });

  const handleDragStart = (e, jobId) => {
    e.dataTransfer.setData('text/plain', jobId);
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData('text/plain');
    if (jobId) onMoveJob(jobId, columnId);
    setDragOverCol(null);
  };

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar empresa ou cargo..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={modelFilter}
            onChange={(e) => setModelFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">Todos os modelos</option>
            {WORK_MODELS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onAddClick}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={17} />
          Nova Vaga
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {JOB_COLUMNS.map((col) => {
          const columnJobs = filteredJobs.filter((j) => j.status === col.id);
          const isOver = dragOverCol === col.id;

          return (
            <div
              key={col.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(col.id);
              }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`flex min-h-[380px] flex-col rounded-2xl border p-3.5 transition ${
                isOver
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20'
                  : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${col.color}`} />
                  <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {col.label}
                  </h2>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${col.badge}`}>
                  {columnJobs.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {columnJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onEdit={onEditJob}
                    onDelete={onDeleteJob}
                    onMove={onMoveJob}
                    onDragStart={handleDragStart}
                  />
                ))}
                {columnJobs.length === 0 && (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400 dark:border-slate-800">
                    Arraste um card aqui
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}