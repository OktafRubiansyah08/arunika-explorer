import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTop({ visible, onClick }: BackToTopProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-30 w-11 h-11 inline-flex items-center justify-center bg-[#071C2C] text-white border border-[#D8C5A5]/60 hover:bg-[#D8C5A5] hover:text-[#071C2C] transition-colors duration-200 shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C5A5]"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
