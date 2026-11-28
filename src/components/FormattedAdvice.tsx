import type {ReactNode} from 'react';

interface FormattedAdviceProps {
  content: string;
}

function renderInlineBold(text: string): ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((segment, idx) => {
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0A0A0A]">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{segment}</span>;
  });
}

export function FormattedAdvice({content}: FormattedAdviceProps) {
  const lines = content.split('\n');

  return (
    <div className="space-y-2.5 text-[15px] leading-[1.65] text-[#24221F]">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={index} className="h-1" aria-hidden="true" />;
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={index} className="flex items-start gap-3 pl-1">
              <span className="font-medium text-[#B5945B] tabular-nums shrink-0 mt-0.5">
                {numberedMatch[1].padStart(2, '0')}.
              </span>
              <p className="flex-1">{renderInlineBold(numberedMatch[2])}</p>
            </div>
          );
        }

        const bulletMatch = line.match(/^[-•*]\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={index} className="flex items-start gap-2.5 pl-1">
              <span
                className="text-[#B5945B] shrink-0 mt-[1px]"
                aria-hidden="true"
              >
                —
              </span>
              <p className="flex-1">{renderInlineBold(bulletMatch[1])}</p>
            </div>
          );
        }

        const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
        if (headingMatch) {
          return (
            <p
              key={index}
              className="font-display text-xl font-semibold text-[#0A0A0A] pt-1"
            >
              {renderInlineBold(headingMatch[1])}
            </p>
          );
        }

        return <p key={index}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}
