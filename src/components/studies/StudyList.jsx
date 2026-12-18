import { useState } from 'react';
import { Plus, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { STUDY_CATEGORIES, STUDY_STATUS, PRIORITIES } from '../../constants/status';

export function StudyList({ studies, onAddClick, onEditStudy, onDeleteStudy, onStatusChange }) {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = studies.filter((item) => {
    const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
    const matchStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchCat && matchStatus;
  });

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">Todas as categorias</option>
            {STUDY_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">Todos os status</option>
            {STUDY_STATUS.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onAddClick}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={17} />
          Novo Tópico
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((study) => {
          const prio = PRIORITIES[study.priority] || PRIORITIES.medium;
          const statusObj = STUDY_STATUS.find((s) => s.id === study.status) || STUDY_STATUS[0];

          return (
            <div
              key={study.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                      {study.category}
                    </span>
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${prio.color}`}>
                      Prioridade {prio.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditStudy(study)}
                      title="Editar"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDeleteStudy(study)}
                      title="Excluir"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h3 className={`mt-2.5 text-base font-semibold ${
                  study.status === 'done'
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-900 dark:text-white'
                }`}>
                  {study.title}
                </h3>

                {study.notes && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {study.notes}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <select
                  value={study.status}
                  onChange={(e) => onStatusChange(study.id, e.target.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold outline-none ${statusObj.badge}`}
                >
                  {STUDY_STATUS.map((s) => (
                    <option key={s.id} value={s.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                      {s.label}
                    </option>
                  ))}
                </select>

                {study.status !== 'done' && (
                  <button
                    onClick={() => onStatusChange(study.id, 'done')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <CheckCircle2 size={14} />
                    Concluir
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500 dark:border-slate-800">
            Nenhum tópico encontrado com os filtros atuais.
          </div>
        )}
      </div>
    </section>
  );
}