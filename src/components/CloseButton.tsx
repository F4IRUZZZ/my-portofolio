import { useContext } from 'react';
import { ModalClose } from './ModalShell';

export default function CloseButton({ onClick }: { onClick: () => void }) {
  const animatedClose = useContext(ModalClose);
  return (
    <button
      type="button"
      onClick={animatedClose ?? onClick}
      aria-label="Close"
      className="btn-tactile inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-sm bg-dark-surface border border-dark-outline-variant font-mono text-mono-sm uppercase text-dark-outline hover:border-dark-accent hover:text-dark-accent"
    >
      <span>ESC</span>
      <span>×</span>
    </button>
  );
}
