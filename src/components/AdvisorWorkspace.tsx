import {ArrowUpRight, Loader2, RotateCcw, Send} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {PROMPT_STARTERS} from '../data/lorealCatalog';
import type {BeautyCategory, ChatMessage} from '../types/chat';
import {FormattedAdvice} from './FormattedAdvice';

const CATEGORIES: BeautyCategory[] = [
  'All',
  'Skincare',
  'Makeup',
  'Haircare',
  'Fragrances',
];

interface AdvisorWorkspaceProps {
  messages: ChatMessage[];
  latestQuestion: string;
  inputValue: string;
  onInputChange: (val: string) => void;
  onSendMessage: (messageText: string) => void;
  isLoading: boolean;
  errorMessage: string | null;
  onRetryLast: () => void;
  onResetConversation: () => void;
  activeCategory: BeautyCategory;
  onCategoryChange: (cat: BeautyCategory) => void;
  userName: string;
  onUserNameChange: (name: string) => void;
}

export function AdvisorWorkspace({
  messages,
  latestQuestion,
  inputValue,
  onInputChange,
  onSendMessage,
  isLoading,
  errorMessage,
  onRetryLast,
  onResetConversation,
  activeCategory,
  onCategoryChange,
  userName,
  onUserNameChange,
}: AdvisorWorkspaceProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading, errorMessage]);

  const userTurnCount = messages.filter((m) => m.role === 'user').length;

  const filteredStarters =
    activeCategory === 'All'
      ? PROMPT_STARTERS
      : PROMPT_STARTERS.filter((item) => item.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
  };

  return (
    <section
      id="advisor"
      aria-labelledby="advisor-heading"
      className="max-w-6xl mx-auto px-6 py-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DFD5]">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B5945B] mb-2">
            Interactive Beauty Consultation
          </p>
          <h2
            id="advisor-heading"
            className="font-display text-3xl md:text-4xl font-semibold text-[#0A0A0A]"
          >
            Smart Product Advisor
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter consultation focus by beauty category"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E4DFD5] rounded-lg self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B5945B] ${
                  isActive
                    ? 'bg-[#0A0A0A] text-[#FAF9F6]'
                    : 'text-[#5A5650] hover:text-[#0A0A0A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E4DFD5] rounded-xl p-6 space-y-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                Consultation Profile
              </h3>
              <p className="mt-1 text-sm text-[#5A5650] leading-relaxed">
                Share your name or skin and hair goals in chat. The advisor retains your context across every turn.
              </p>
            </div>

            <div>
              <label
                htmlFor="visitorName"
                className="block text-xs font-medium text-[#5A5650] mb-1.5"
              >
                Your Name (optional)
              </label>
              <input
                id="visitorName"
                type="text"
                value={userName}
                onChange={(e) => onUserNameChange(e.target.value)}
                placeholder="e.g., Camille"
                maxLength={40}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E4DFD5] rounded-lg text-[#141414] placeholder:text-[#8E887F] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="pt-4 border-t border-[#E4DFD5] flex items-center justify-between text-xs text-[#5A5650]">
              <span className="tabular-nums">
                Questions asked: <strong className="text-[#0A0A0A]">{userTurnCount}</strong>
              </span>
              {userTurnCount > 0 && (
                <button
                  type="button"
                  onClick={onResetConversation}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] hover:text-[#B5945B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear Thread
                </button>
              )}
            </div>
          </div>

          <div id="routines" className="bg-[#F2EFE9]/70 border border-[#E4DFD5] rounded-xl p-6">
            <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
              Suggested Ritual Prompts
            </h3>
            <p className="mt-1 text-xs text-[#5A5650]">
              Select a prompt to start or continue your consultation.
            </p>
            <div className="mt-4 space-y-2.5">
              {filteredStarters.map((starter) => (
                <button
                  key={starter.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    onSendMessage(starter.prompt);
                    inputRef.current?.focus();
                  }}
                  className="w-full text-left p-3.5 bg-white border border-[#E4DFD5] rounded-lg hover:border-[#B5945B] transition-colors group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#B5945B]"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#B5945B]">
                    <span>{starter.category}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#8E887F] group-hover:text-[#0A0A0A] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#141414] leading-snug">
                    {starter.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 bg-white border border-[#E4DFD5] rounded-xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E4DFD5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#5A5650]">
              <span className="font-semibold text-[#0A0A0A]">L’Oréal Beauty Concierge</span>
              <span aria-hidden="true">·</span>
              <span>Skincare, Makeup, Haircare &amp; Fragrances</span>
            </div>
            <span className="text-xs text-[#5A5650]">
              Focus: <strong className="font-medium text-[#0A0A0A]">{activeCategory}</strong>
            </span>
          </div>

          {latestQuestion && (
            <div
              aria-live="polite"
              className="px-6 py-3.5 bg-[#F2EFE9]/85 border-b border-[#E4DFD5]"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5945B]">
                Latest Question
              </p>
              <p className="mt-1 font-display text-lg font-medium text-[#0A0A0A] leading-snug">
                “{latestQuestion}”
              </p>
            </div>
          )}

          <div
            ref={scrollContainerRef}
            className="h-[440px] overflow-y-auto px-6 py-6 space-y-5 bg-[#FAF9F6]/45"
          >
            {messages.map((message) => {
              const isUser = message.role === 'user';
              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] md:max-w-[78%] px-5 py-3.5 ${
                      isUser
                        ? 'bg-[#0A0A0A] text-[#FAF9F6] rounded-2xl rounded-br-sm'
                        : 'bg-white border border-[#E4DFD5] text-[#141414] rounded-2xl rounded-bl-sm'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                    ) : (
                      <FormattedAdvice content={message.content} />
                    )}
                  </div>
                  <div className="mt-1.5 px-1 flex items-center gap-1.5 text-[11px] text-[#767068]">
                    <span>{isUser ? (userName.trim() || 'You') : 'L’Oréal Advisor'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{message.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="px-5 py-3.5 bg-white border border-[#E4DFD5] rounded-2xl rounded-bl-sm flex items-center gap-2.5 text-sm text-[#5A5650]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#B5945B]" aria-hidden="true" />
                  <span>Composing your personalized L’Oréal recommendation…</span>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="p-4 bg-[#F9F1EF] border border-[#DFC1B9] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#6E2C1E]"
              >
                <span>{errorMessage}</span>
                <button
                  type="button"
                  onClick={onRetryLast}
                  className="px-3.5 py-1.5 text-xs font-medium bg-[#0A0A0A] text-[#FAF9F6] rounded-md hover:bg-[#2A2825] transition-colors shrink-0 cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-4 bg-white border-t border-[#E4DFD5] flex items-center gap-3"
          >
            <label htmlFor="chatInput" className="sr-only">
              Ask the L’Oréal Advisor about products or beauty routines
            </label>
            <input
              ref={inputRef}
              id="chatInput"
              name="chatInput"
              type="text"
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="Ask about L’Oréal skincare, makeup, haircare, fragrances, or routines…"
              autoComplete="off"
              disabled={isLoading}
              className="flex-1 min-h-[48px] px-4 py-3 text-[15px] bg-[#FAF9F6] border border-[#E4DFD5] rounded-lg text-[#141414] placeholder:text-[#767068] focus:outline-none focus:border-[#0A0A0A] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || inputValue.trim().length === 0}
              aria-label="Send message"
              className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#0A0A0A] text-[#FAF9F6] rounded-lg hover:bg-[#B5945B] hover:text-[#0A0A0A] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
            >
              <Send className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
