export function exportBackupJSON(jobs, studies) {
  const data = {
    app: 'DevTrack',
    exportedAt: new Date().toISOString(),
    jobs,
    studies,
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `devtrack-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function importBackupJSON(file, onSuccess, onError) {
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed.jobs) && Array.isArray(parsed.studies)) {
        onSuccess(parsed.jobs, parsed.studies);
      } else {
        onError('O arquivo JSON não está no formato válido do DevTrack.');
      }
    } catch {
      onError('Não foi possível ler o arquivo. Verifique se é um JSON válido.');
    }
  };
  reader.readAsText(file);
}