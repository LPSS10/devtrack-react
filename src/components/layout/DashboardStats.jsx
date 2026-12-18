import { Briefcase, Send, MessageSquare, CheckCircle2 } from 'lucide-react';

export function DashboardStats({ jobs, studies }) {
  const totalJobs = jobs.length;
  const interviews = jobs.filter((j) => j.status === 'interview').length;
  const tests = jobs.filter((j) => j.status === 'test').length;
  const doneStudies = studies.filter((s) => s.status === 'done').length;
  const studyProgress = studies.length > 0 ? Math.round((doneStudies / studies.length) * 100) : 0;

  const cards = [
    { label: 'Total de Vagas', value: totalJobs, icon: Briefcase, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30' },
    { label: 'Testes Técnicos', value: tests, icon: Send, color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30' },
    { label: 'Entrevistas', value: interviews, icon: MessageSquare, color: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30' },
    { label: 'Estudos Concluídos', value: `${doneStudies}/${studies.length}`, icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' },
  ];

  return (
    <section className="mb-8 space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Progresso do Plano de Estudos
          </span>
          <span className="font-bold text-indigo-600 dark:text-indigo-400">{studyProgress}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500 dark:bg-indigo-500"
            style={{ width: `${studyProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
}