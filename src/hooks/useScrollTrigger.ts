import { useState, useEffect, useRef, useCallback } from 'react';

type ScrollTrigger = {
  ref: React.RefObject<HTMLDivElement | null>;
  isVisible: boolean;
};

export default function useScrollTrigger(): ScrollTrigger {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const cb = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    setIsVisible(entry.isIntersecting);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(cb, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [cb]);
  return { ref, isVisible };
}
