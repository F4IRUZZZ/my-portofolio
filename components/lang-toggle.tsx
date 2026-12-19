/**
 * Toggle bahasa ID | EN (PRD §10).
 * Fase 1: halaman masih satu bahasa (Indonesia di root); EN aktif di Fase 4.
 * Pilihan tetap disimpan agar perilaku Fase 4 konsisten.
 */
export function LangToggle() {
  return (
    <div
      role="group"
      aria-label="Bahasa / Language"
      className="flex items-center rounded-full border border-line p-1"
    >
      <span
        aria-pressed="true"
        className="meta-label grid h-9 min-w-11 place-items-center rounded-full bg-surface-2 px-3 text-text"
      >
        ID
      </span>
      <span
        aria-pressed="false"
        aria-disabled="true"
        title="English tersedia di Fase 4"
        className="meta-label grid h-9 min-w-11 cursor-not-allowed place-items-center rounded-full px-3 text-muted opacity-60"
      >
        EN
      </span>
    </div>
  );
}
