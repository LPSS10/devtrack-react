export const JOB_COLUMNS = [
  { id: 'applied', label: 'Aplicado', color: 'bg-blue-500', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  { id: 'test', label: 'Teste Técnico', color: 'bg-amber-500', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  { id: 'interview', label: 'Entrevista', color: 'bg-purple-500', badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' },
  { id: 'done', label: 'Finalizado / Aprovado', color: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
];

export const WORK_MODELS = ['Remoto', 'Híbrido', 'Presencial'];

export const STUDY_STATUS = [
  { id: 'todo', label: 'A Estudar', badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
  { id: 'doing', label: 'Em Andamento', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  { id: 'done', label: 'Concluído', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
];

export const STUDY_CATEGORIES = ['Front-end', 'Back-end', 'IA / LLMs', 'Banco de Dados', 'DevOps', 'Soft Skills'];

export const PRIORITIES = {
  high: { label: 'Alta', color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300' },
  medium: { label: 'Média', color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-300' },
  low: { label: 'Baixa', color: 'text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300' },
};