import type { JSX } from 'react';
export default function Footer(): JSX.Element {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-content flex-wrap justify-between gap-3 px-6 py-6 font-mono text-[13px] text-mist/65">
        <span>© {new Date().getFullYear()} Tal Weiss</span>
        <span>Built with React · Tailwind · Devicons</span>
      </div>
    </footer>
  );
}
