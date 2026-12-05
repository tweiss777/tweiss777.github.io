import { useCallback, useEffect, useState } from 'react';
import '../../scss/Modal.scss';
import { JSX } from 'react';

interface IProps {
  children: JSX.Element | JSX.Element[];
  header?: string;
  footer?: JSX.Element | JSX.Element[];
  onClose: () => void;
}

export default function Modal({ onClose, header, children }: IProps): JSX.Element {
  const [state, setState] = useState<'enter' | 'enter-active' | 'exit'>('enter');

  const closeModal = useCallback(() => {
    setState('exit');
    setTimeout(onClose, 250);
  }, [onClose]);

  useEffect(() => {
    function closeOnEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeModal();
      }
    }

    document.addEventListener('keydown', closeOnEscape);

    requestAnimationFrame(() => {
      setState('enter-active');
    });

    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [closeModal]);

  return (
    <div onClick={closeModal} className={`modal-container ${state}`}>
      <div className="modal">
        <button onClick={closeModal} className="close-btn">
          ✖
        </button>

        <div className="modal-content">
          {header && (
            <>
              <div className="modal-header">
                <h1>{header}</h1>
              </div>
              <hr />
            </>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
