import { useEffect } from 'react';
import { Header } from '../../src/components/Header';
import { Footer } from '../../src/components/Footer';

interface Session {
  id?: string;
  title: string;
  meta: string;
  description: string;
  cta: string;
  href: string;
}

const sessions: Session[] = [
  {
    title: 'Strategy Session',
    meta: '30 min · free',
    description:
      "For founders and technical leaders working through a specific architecture, infrastructure or AI strategy decision. Bring the problem and we'll pressure-test your approach.",
    cta: 'Book a Strategy Session',
    href: 'https://cal.com/anuradha/strategy-session',
  },
  {
    id: 'kickstart',
    title: 'AI Kickstart',
    meta: '30 min · free · limited sessions each month',
    description:
      "For small businesses that want a practical starting point with AI. We'll look at how you work today, pick the two or three places AI will make the biggest difference, and sketch out what to do first and what to leave for later.",
    cta: 'Book a Kickstart',
    href: 'https://cal.com/anuradha/ai-kickstart',
  },
  {
    title: 'Pathfinder Session',
    meta: '30 min · free',
    description:
      'For students and early-career people choosing a path into tech: which skills to learn and which career decisions to weigh. Not for job referrals or resume reviews.',
    cta: 'Book a Pathfinder Session',
    href: 'https://cal.com/anuradha/pathfinder-session',
  },
];

export default function Page() {
  useEffect(() => {
    document.title = 'Work with me: Advisory, Consulting & Mentorship | Anuradha Weeraman';
  }, []);

  return (
    <div className="min-h-screen bg-theme-bg-primary flex flex-col">
      <Header />

      <main className="page-enter mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
        <a
          href="/"
          className="text-base text-theme-text-tertiary hover:text-theme-accent-primary transition-colors mb-10 inline-flex items-center gap-2 group"
          aria-label="Back to homepage"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Home</span>
        </a>

        <header className="mb-10 sm:mb-12">
          <h1 className="font-display text-4xl font-normal leading-tight tracking-tight text-theme-text-primary sm:text-5xl lg:text-6xl">
            Advisory, consulting &amp; mentorship
          </h1>
          <p className="font-editorial mt-6 max-w-2xl text-lg leading-relaxed text-theme-text-secondary sm:text-xl">
            Alongside my own ventures, I take on a limited number of free sessions each month: advisory discussions for
            founders and technical leaders, AI kickstarts for small businesses, and mentorship for people starting out in
            tech. Pick the session that fits where you are.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          {sessions.map((session) => (
            <article
              key={session.title}
              id={session.id}
              className="flex scroll-mt-28 flex-col rounded-2xl md:row-span-4 md:grid md:grid-rows-subgrid md:gap-0 border border-theme-border-primary bg-theme-bg-secondary p-6 sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-theme-accent-hover">{session.meta}</p>
              <h2 className="font-brand-display mt-3 text-2xl font-normal leading-tight text-theme-text-primary sm:text-3xl">
                {session.title}
              </h2>
              <p className="font-editorial mt-4 flex-1 text-base leading-relaxed text-theme-text-secondary">
                {session.description}
              </p>
              <a
                href={session.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full border border-theme-accent-primary/50 px-5 py-3 text-sm font-semibold text-theme-accent-hover transition-colors hover:border-theme-accent-hover hover:bg-theme-accent-primary/10"
              >
                {session.cta} <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <p className="font-editorial mt-10 border-t border-theme-border-secondary/80 pt-7 text-lg text-theme-text-secondary">
          For longer engagements or anything else, email{' '}
          <span className="text-theme-accent-primary">anuradha@[my last name].com</span>.
        </p>

        <ul className="mt-12 space-y-2 text-xs leading-relaxed text-theme-text-tertiary/80">
          <li>
            Free sessions provide general guidance only and are not professional, legal or financial advice. No
            engagement is created by booking a session.
          </li>
          <li>Anything you share is kept confidential. Sessions are not recorded without your consent.</li>
        </ul>
      </main>

      <Footer />
    </div>
  );
}
