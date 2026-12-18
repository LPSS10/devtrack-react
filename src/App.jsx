import { useState } from 'react';
import { INITIAL_JOBS, INITIAL_STUDIES } from './data/initialData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { exportBackupJSON, importBackupJSON } from './utils/exportImport';
import { Header } from './components/layout/Header';
import { DashboardStats } from './components/layout/DashboardStats';
import { KanbanBoard } from './components/jobs/KanbanBoard';
import { JobModal } from './components/jobs/JobModal';
import { StudyList } from './components/studies/StudyList';
import { StudyModal } from './components/studies/StudyModal';
import { ConfirmDialog } from './components/ui/ConfirmDialog';

export function App() {
  const [jobs, setJobs] = useLocalStorage('devtrack_jobs', INITIAL_JOBS);
  const [studies, setStudies] = useLocalStorage('devtrack_studies', INITIAL_STUDIES);
  const { theme, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState('jobs');
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [studyModalOpen, setStudyModalOpen] = useState(false);
  const [editingStudy, setEditingStudy] = useState(null);

  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const [feedback, setFeedback] = useState('');

  const showToast = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  // --- Vagas ---
  const handleSaveJob = (jobData) => {
    setJobs((prev) => {
      const exists = prev.some((j) => j.id === jobData.id);
      return exists ? prev.map((j) => (j.id === jobData.id ? jobData : j)) : [jobData, ...prev];
    });
    showToast('Vaga salva com sucesso!');
  };

  const handleMoveJob = (jobId, newStatus) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j)));
  };

  const handleDeleteJob = (job) => {
    setConfirmState({
      isOpen: true,
      title: 'Excluir vaga',
      message: `Deseja remover a vaga "${job.role}" em ${job.company}?`,
      onConfirm: () => {
        setJobs((prev) => prev.filter((j) => j.id !== job.id));
        showToast('Vaga removida.');
      },
    });
  };

  // --- Estudos ---
  const handleSaveStudy = (studyData) => {
    setStudies((prev) => {
      const exists = prev.some((s) => s.id === studyData.id);
      return exists ? prev.map((s) => (s.id === studyData.id ? studyData : s)) : [studyData, ...prev];
    });
    showToast('Tópico salvo com sucesso!');
  };

  const handleStudyStatusChange = (studyId, newStatus) => {
    setStudies((prev) => prev.map((s) => (s.id === studyId ? { ...s, status: newStatus } : s)));
  };

  const handleDeleteStudy = (study) => {
    setConfirmState({
      isOpen: true,
      title: 'Excluir tópico',
      message: `Deseja remover "${study.title}" do seu plano de estudos?`,
      onConfirm: () => {
        setStudies((prev) => prev.filter((s) => s.id !== study.id));
        showToast('Tópico removido.');
      },
    });
  };

  // --- Backup & Reset ---
  const handleImport = (file) => {
    importBackupJSON(
      file,
      (importedJobs, importedStudies) => {
        setJobs(importedJobs);
        setStudies(importedStudies);
        showToast('Backup importado com sucesso!');
      },
      (err) => showToast(err)
    );
  };

  const handleReset = () => {
    setConfirmState({
      isOpen: true,
      title: 'Restaurar dados de exemplo',
      message: 'Isso substituirá suas vagas e estudos atuais pelos dados iniciais de demonstração.',
      onConfirm: () => {
        setJobs(INITIAL_JOBS);
        setStudies(INITIAL_STUDIES);
        showToast('Dados de exemplo restaurados.');
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        onExport={() => exportBackupJSON(jobs, studies)}
        onImport={handleImport}
        onReset={handleReset}
      />

      {feedback && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:bg-indigo-600">
          {feedback}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        <DashboardStats jobs={jobs} studies={studies} />

        {activeTab === 'jobs' ? (
          <KanbanBoard
            jobs={jobs}
            onAddClick={() => {
              setEditingJob(null);
              setJobModalOpen(true);
            }}
            onEditJob={(job) => {
              setEditingJob(job);
              setJobModalOpen(true);
            }}
            onDeleteJob={handleDeleteJob}
            onMoveJob={handleMoveJob}
          />
        ) : (
          <StudyList
            studies={studies}
            onAddClick={() => {
              setEditingStudy(null);
              setStudyModalOpen(true);
            }}
            onEditStudy={(study) => {
              setEditingStudy(study);
              setStudyModalOpen(true);
            }}
            onDeleteStudy={handleDeleteStudy}
            onStatusChange={handleStudyStatusChange}
          />
        )}
      </main>

      <JobModal
        isOpen={jobModalOpen}
        onClose={() => setJobModalOpen(false)}
        onSave={handleSaveJob}
        initialJob={editingJob}
      />

      <StudyModal
        isOpen={studyModalOpen}
        onClose={() => setStudyModalOpen(false)}
        onSave={handleSaveStudy}
        initialStudy={editingStudy}
      />

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        onClose={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmState.onConfirm}
        title={confirmState.title}
        message={confirmState.message}
        confirmText="Excluir"
      />
    </div>
  );
}

export default App;