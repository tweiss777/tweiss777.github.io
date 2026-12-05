import { CSSTransition, SwitchTransition } from 'react-transition-group';
import '../scss/TransitionStyles.scss';
import { useLocation } from 'react-router-dom';
import type { JSX } from 'react';
interface IProps {
  nodeRef: React.RefObject<HTMLDivElement | null>;
  outlet: React.ReactElement | null;
}

export default function TransitionWrapper({ outlet, nodeRef }: IProps): JSX.Element {
  const location = useLocation();
  return (
    <>
      <SwitchTransition>
        <CSSTransition
          key={location.key}
          timeout={300}
          classNames="my-transition"
          nodeRef={nodeRef}
          unmountOnExit
        >
          {(_state) => (
            <div className="wrapper-container my-transition" ref={nodeRef}>
              {outlet}
            </div>
          )}
        </CSSTransition>
      </SwitchTransition>
    </>
  );
}
