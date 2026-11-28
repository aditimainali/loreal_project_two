import {X} from 'lucide-react';
import {useEffect} from 'react';

export type LegalTopic = 'privacy' | 'terms' | 'contact' | null;

interface LegalModalProps {
  topic: LegalTopic;
  onClose: () => void;
}

const MODAL_COPY: Record<Exclude<LegalTopic, null>, {title: string; body: string[]}> = {
  privacy: {
    title: 'Privacy Notice',
    body: [
      'Your consultation messages and optional beauty preferences (such as your name or preferred category) are used strictly during your active session to tailor L’Oréal product and routine recommendations.',
      'Conversation context is routed securely through a Cloudflare Worker proxy without exposing API credentials to your browser, and you may clear your consultation history at any time using New Consultation.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      'The L’Oréal Smart Product Advisor provides educational guidance on L’Oréal skincare, makeup, haircare, and fragrance lines along with general daily routine suggestions.',
      'Recommendations are cosmetic and informational in nature. For specific dermatological conditions or ingredient sensitivities, please patch-test products and consult a qualified dermatologist.',
    ],
  },
  contact: {
    title: 'Contact L’Oréal Consumer Care',
    body: [
      'Looking for shade matching assistance, batch code verification, or regional availability for a specific L’Oréal Paris or L’Oréal Luxe formula?',
      'Visit your regional L’Oréal Paris flagship site or ask the Smart Product Advisor directly about ingredient lists, layering order, and routine substitutions.',
    ],
  },
};

export function LegalModal({topic, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const content = MODAL_COPY[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF9F6] border border-[#E4DFD5] rounded-xl p-7 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4DFD5]">
          <h2
            id="legal-modal-title"
            className="font-display text-2xl font-semibold text-[#0A0A0A]"
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#5A5650] hover:text-[#0A0A0A] rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B5945B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#24221F]">
          {content.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium bg-[#0A0A0A] text-[#FAF9F6] rounded-md hover:bg-[#2A2825] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
