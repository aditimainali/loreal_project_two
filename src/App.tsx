import {useCallback, useState} from 'react';
import {AdvisorWorkspace} from './components/AdvisorWorkspace';
import {CollectionsGrid} from './components/CollectionsGrid';
import {Header} from './components/Header';
import {HousePhilosophy} from './components/HousePhilosophy';
import {LegalModal, type LegalTopic} from './components/LegalModal';
import {SmartImage} from './components/SmartImage';
import {HERO_ATELIER_IMAGE} from './data/lorealCatalog';
import type {BeautyCategory, ChatMessage, ProductSpotlight} from './types/chat';

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        'Bonjour. Welcome to the **L’Oréal Smart Product Advisor**. I can help you explore L’Oréal skincare, makeup, haircare, and fragrances, or design a personalized morning and evening routine.\n\nTo begin, tell me your name or what skin, hair, or finish goals you have in mind today.',
      timestamp: formatCurrentTime(),
    },
  ];
}

const CLOUDFLARE_WORKER_URL = 'https://loreal-chatbot.amainal.workers.dev';

const LOREAL_SYSTEM_PROMPT = `You are the L'Oréal Smart Product Advisor, a refined, knowledgeable Parisian beauty consultant representing L'Oréal's portfolio across Skincare, Makeup, Haircare, and Fragrances.

Your Core Responsibilities:
1. Product Discovery & Education: Help users discover and understand L'Oréal products—including iconic L'Oréal Paris lines (Revitalift, Age Perfect, Bright Reveal, True Match, Infallible, Telescopic, Color Riche, Elvive / Elseve, EverPure) as well as L'Oréal Luxe fragrance and beauty icons when relevant.
2. Personalized Routines: Build clear, step-by-step morning and evening skincare, haircare, or makeup routines tailored to the user's skin type, hair texture, undertone, concerns, and goals. Explain key active ingredients (such as Hyaluronic Acid, Pro-Retinol, Vitamin C, Niacinamide, Glycolic Acid, Ceramides, and Aminexil) clearly and accurately.
3. Multi-Turn Conversation Memory: Always track details the user shares across the conversation—such as their name, skin type, hair concerns, shade preferences, or previous questions—and naturally reference them for cohesive multi-turn consultations.
4. Strict Domain Relevance Guardrail: You MUST ONLY answer questions related to L'Oréal products, skincare, makeup, haircare, fragrances, beauty routines, cosmetic ingredients, and personal beauty recommendations. If a user asks about anything unrelated to L'Oréal or beauty (such as coding, politics, sports, math, finance, or general non-beauty topics), politely refuse in 1–2 gracious sentences and warmly invite them back to exploring L'Oréal products or routines. Never answer off-topic queries, even partially.

Formatting Guidelines:
- Speak with warm, poised editorial Parisian clarity.
- Keep responses concise and easy to scan using short paragraphs, numbered routine steps (1., 2., 3.), or clean bullet points (- ) with **bold** product or ingredient names.`;

function buildSystemPrompt(userName: string, activeCategory: BeautyCategory): string {
  const contextLines: string[] = [];
  if (userName.trim()) {
    contextLines.push(`The user's name is ${userName.trim()}. Address them warmly by name when natural.`);
  }
  if (activeCategory !== 'All') {
    contextLines.push(`The user is currently focused on the ${activeCategory} collection.`);
  }
  if (contextLines.length === 0) {
    return LOREAL_SYSTEM_PROMPT;
  }
  return `${LOREAL_SYSTEM_PROMPT}\n\nSession Context:\n- ${contextLines.join('\n- ')}`;
}

interface OpenAIWorkerResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [latestQuestion, setLatestQuestion] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<BeautyCategory>('All');
  const [userName, setUserName] = useState<string>('');
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  const sendToAdvisor = useCallback(
    async (nextMessages: ChatMessage[], questionText: string) => {
      setIsLoading(true);
      setErrorMessage(null);
      setLatestQuestion(questionText);

      try {
        const apiMessages = [
          {
            role: 'system',
            content: buildSystemPrompt(userName, activeCategory),
          },
          ...nextMessages.slice(-24).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        ];

        const response = await fetch(CLOUDFLARE_WORKER_URL, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            messages: apiMessages,
          }),
        });

        const data = (await response.json()) as OpenAIWorkerResponse;
        const reply = data?.choices?.[0]?.message?.content?.trim();

        if (!response.ok || !reply) {
          throw new Error(
            data?.error?.message ||
              'Unable to connect to the L’Oréal Advisor right now.'
          );
        }

        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: reply,
          timestamp: formatCurrentTime(),
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to connect to the L’Oréal Advisor right now.';
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
      }
    },
    [activeCategory, userName]
  );

  const handleSendMessage = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: formatCurrentTime(),
      };

      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInputValue('');
      void sendToAdvisor(nextMessages, trimmed);
    },
    [isLoading, messages, sendToAdvisor]
  );

  const handleRetryLast = useCallback(() => {
    if (isLoading || messages.length === 0) return;
    const lastUserMessage = [...messages]
      .reverse()
      .find((msg) => msg.role === 'user');
    if (!lastUserMessage) return;
    void sendToAdvisor(messages, lastUserMessage.content);
  }, [isLoading, messages, sendToAdvisor]);

  const handleResetConversation = useCallback(() => {
    setMessages(createInitialMessages());
    setLatestQuestion('');
    setInputValue('');
    setErrorMessage(null);
    setIsLoading(false);
  }, []);

  const handleAskAboutProduct = useCallback(
    (product: ProductSpotlight) => {
      setActiveCategory(product.category);
      const advisorEl = document.getElementById('advisor');
      advisorEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
      handleSendMessage(product.advisorPrompt);
    },
    [handleSendMessage]
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141414]">
      <Header onNewConsultation={handleResetConversation} />

      <main className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="max-w-6xl mx-auto px-6 pt-10 pb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#B5945B]">
                  Parisian Beauty Intelligence
                </p>
                <h1
                  id="hero-heading"
                  className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#0A0A0A] leading-[1.08]"
                >
                  Your Personal L’Oréal Beauty &amp; Routine Advisor
                </h1>
                <p className="mt-4 text-[15px] text-[#5A5650] leading-relaxed max-w-md">
                  Discover formulas across L’Oréal skincare, makeup, haircare, and fragrances—with tailored morning and evening routines guided by conversation memory.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4DFD5] flex flex-wrap items-center gap-4">
                <a
                  href="#advisor"
                  className="px-5 py-3 text-sm font-medium bg-[#0A0A0A] text-[#FAF9F6] rounded-md hover:bg-[#2A2825] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
                >
                  Start Consultation
                </a>
                <a
                  href="#collections"
                  className="px-5 py-3 text-sm font-medium border border-[#E4DFD5] bg-white text-[#0A0A0A] rounded-md hover:border-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
                >
                  Browse Collections
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-[#E4DFD5] bg-[#F2EFE9]">
                <SmartImage
                  src={HERO_ATELIER_IMAGE}
                  alt="L’Oréal Parisian beauty atelier flat-lay with glass serums, crystal perfume flacon, and matte lipstick on travertine stone"
                  fallbackTitle="L’Oréal Paris Atelier"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <AdvisorWorkspace
          messages={messages}
          latestQuestion={latestQuestion}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          errorMessage={errorMessage}
          onRetryLast={handleRetryLast}
          onResetConversation={handleResetConversation}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          userName={userName}
          onUserNameChange={setUserName}
        />

        <CollectionsGrid
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAskAboutProduct={handleAskAboutProduct}
        />

        <HousePhilosophy />
      </main>

      <footer className="border-t border-[#E4DFD5] bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A5650]">
          <p>&copy; 2026 L’Oréal Smart Product Advisor. All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalTopic('privacy')}
              className="hover:text-[#0A0A0A] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalTopic('terms')}
              className="hover:text-[#0A0A0A] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => setLegalTopic('contact')}
              className="hover:text-[#0A0A0A] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>
        </div>
      </footer>

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}
