import { useEffect, useRef, type ReactNode } from 'react';
import type { JSX } from 'react';

type DialogProps = {
  titleId: string;
  onClose: () => void;
  children: ReactNode;
};

function isOutside(event: PointerEvent, dialog: HTMLDialogElement) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

export default function Dialog({ titleId, onClose, children }: DialogProps): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event, dialog);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event, dialog)) dialog.close();
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="modal-dialog m-auto max-h-[min(82dvh,800px)] w-[min(92vw,760px)] max-w-none overflow-y-auto rounded-[14px] border border-white/10 bg-panel p-0 text-mist shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <form method="dialog" className="sticky top-0 z-10 flex justify-end bg-panel/95 p-3">
        <button
          type="submit"
          autoFocus
          className="icon-button h-10 w-10 bg-panel"
          aria-label="Close role details"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </form>
      <div className="px-6 pb-8 pt-0 md:px-9">{children}</div>
    </dialog>
  );
}
