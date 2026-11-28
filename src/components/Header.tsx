import {LorealLogo} from './LorealLogo';

interface HeaderProps {
  onNewConsultation: () => void;
}

export function Header({onNewConsultation}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
          aria-label="L'Oréal Paris Home"
        >
          <LorealLogo className="h-9 w-auto" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A5650]"
        >
          <a
            href="#advisor"
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 decoration-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
          >
            Advisor
          </a>
          <a
            href="#collections"
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 decoration-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
          >
            Collections
          </a>
          <a
            href="#routines"
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 decoration-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
          >
            Routines
          </a>
          <a
            href="#philosophy"
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 decoration-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
          >
            Philosophy
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onNewConsultation}
            className="px-4 py-2.5 text-xs font-medium tracking-wide bg-[#0A0A0A] text-[#FAF9F6] rounded-md hover:bg-[#2A2825] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
          >
            New Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
