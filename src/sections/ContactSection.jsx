import {
  BriefcaseBusiness,
  Code2,
  Flame,
  GraduationCap,
  Link2,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
} from "lucide-react";
import FadeUp from "../components/motion/FadeUp";
import { Button } from "../components/ui/button";
import { contact } from "../data/contact";
import { projectLab } from "../data/projects";
import { cn } from "../lib/cn";

const NOW_BUILDING = [
  "Building SPARK",
  "Scaling Befit Behit",
  "Exploring AI Systems",
  "Preparing for Hackathons",
  "Reading More, Scrolling Less",
];

const OPPORTUNITY_CARDS = [
  {
    title: "Internships",
    body: "Looking to join a fast-paced engineering team to ship real-world products and learn from senior engineers.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Startup Collaboration",
    body: "Passionate about 0 to 1 building. Happy to collaborate on early-stage ideas and MVPs.",
    icon: Rocket,
  },
  {
    title: "Freelance Projects",
    body: "Available for select freelance work focused on modern web applications and complex UI development.",
    icon: Code2,
  },
  {
    title: "Hackathons",
    body: "Always looking for ambitious teammates to build crazy ideas over the weekend. Reach out if you need a builder.",
    icon: Flame,
    accent: true,
  },
];

const BUILD_STATUS = {
  SPARK: { label: "Active", dot: "bg-[var(--status-shipped)]", text: "text-[var(--status-shipped)]" },
  "Befit Behit": { label: "Live", dot: "bg-[var(--status-shipped)]", text: "text-[var(--status-shipped)]" },
  KiraayaShield: { label: "Validation", dot: "bg-[var(--status-prototype)]", text: "text-[var(--status-prototype)]" },
  BreakDustin: { label: "Building", dot: "bg-[var(--status-progress)]", text: "text-[var(--status-progress)]" },
};

const PROFILE_SIGNALS = [
  { label: contact.location, icon: MapPin },
  { label: "First-Year B.Tech CSE", icon: GraduationCap },
  { label: "Research Head — RnD Club", icon: Sparkles },
  { label: "Hackathon Builder", icon: Flame },
  { label: "Fast Learner", icon: Link2 },
  { label: contact.responseTime, icon: Mail },
];

const WHY_REACH_OUT = [
  {
    title: "Need an Intern?",
    body: "I bring a builder's mindset. I don't just write code; I take ownership of features, think about the user experience, and ship practically. Low ego, high output.",
  },
  {
    title: "Building a Startup?",
    body: "I understand the need for speed and iteration in early stages. I can help rapidly prototype ideas, build clean MVPs, and validate assumptions quickly.",
  },
  {
    title: "Need a Builder?",
    body: "Whether it's a hackathon weekend or a complex freelance project, I focus on practical outcomes over theoretical perfection. I build to solve problems.",
  },
];

const CURRENT_BUILDS = [
  { title: "SPARK" },
  { title: "Befit Behit" },
  { title: "KiraayaShield" },
  { title: "BreakDustin" },
].filter((item) => {
  if (item.title === "SPARK" || item.title === "Befit Behit") return true;
  return projectLab.some((project) => project.title === item.title);
});

function ContactEyebrow({ children, centered = false }) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint",
        centered && "text-center"
      )}
    >
      {children}
    </span>
  );
}

function OpportunityCard({ item }) {
  const Icon = item.icon;

  return (
    <article
      className={cn(
        "interactive-card rounded-[16px] border bg-surface-1 p-5 md:p-6",
        item.accent ? "border-accent/30" : "border-hairline"
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "interactive-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border",
            item.accent ? "border-accent/20 bg-accent-subtle text-accent" : "border-hairline bg-surface-2 text-accent"
          )}
        >
          <Icon className="h-4 w-4" />
        </div>

        <div className="min-w-0">
          <h3 className="interactive-title-reveal text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-ink md:text-[20px]">{item.title}</h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-ink-muted">{item.body}</p>
        </div>
      </div>
    </article>
  );
}

function CurrentBuildCard({ item }) {
  const config = BUILD_STATUS[item.title];
  if (!config) return null;

  return (
    <article className="interactive-card rounded-[14px] border border-hairline bg-surface-1 p-5 hover:bg-surface-2">
      <div className="mb-3 flex items-center gap-2">
        <span aria-hidden="true" className={cn("interactive-dot h-2 w-2 rounded-full", config.dot)} />
        <span className={cn("font-mono text-[10px] font-medium uppercase tracking-[0.12em]", config.text)}>{config.label}</span>
      </div>
      <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-ink md:text-[16px]">{item.title}</h3>
    </article>
  );
}

function ProfileSignal({ item }) {
  const Icon = item.icon;

  return (
    <li className="interactive-chip rounded-[8px] border border-hairline bg-surface-1 px-3 py-2 font-mono text-[12px] font-medium tracking-[0.02em] text-ink hover:bg-surface-2">
      <span className="inline-flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-ink-faint" />
        {item.label}
      </span>
    </li>
  );
}

function WhyReachOutCard({ item }) {
  return (
    <article className="interactive-card rounded-[16px] border border-hairline bg-surface-1 p-5 hover:bg-surface-2 md:p-6">
      <h3 className="interactive-title-reveal text-[24px] font-medium leading-[1.28] tracking-[-0.025em] text-ink md:text-[20px]">{item.title}</h3>
      <p className="mt-4 text-[14px] leading-[1.72] text-ink-muted">{item.body}</p>
    </article>
  );
}

function CTAButton({ href, children, primary = false, icon: Icon }) {
  if (!href) return null;

  if (primary) {
    return (
      <a href={href} rel={href.startsWith("mailto:") ? undefined : "noreferrer"} target={href.startsWith("mailto:") ? undefined : "_blank"}>
        <Button className="h-11 rounded-[10px] bg-accent px-6 text-[14px] font-medium text-white shadow-[0_10px_32px_rgba(124,111,247,0.2)] hover:bg-accent/90">
          {Icon ? <Icon className="h-4 w-4" /> : null}
          {children}
        </Button>
      </a>
    );
  }

  return (
    <a
      className="focus-ring interactive-button inline-flex h-11 items-center justify-center rounded-[10px] border border-hairline bg-surface-1 px-5 text-[14px] font-medium text-ink transition-colors hover:bg-surface-2"
      href={href}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
    >
      {children}
    </a>
  );
}

function DisabledCTA({ children }) {
  return (
    <span className="interactive-button inline-flex h-11 items-center justify-center px-4 text-[14px] font-medium text-ink-muted underline decoration-ink-faint/40 underline-offset-4">
      {children}
    </span>
  );
}

export default function ContactSection() {
  const emailHref = contact.email ? `mailto:${contact.email}` : "";
  const linkedinHref = contact.linkedin || "";
  const githubHref = contact.github || "";
  const resumeHref = contact.resume || "";

  return (
    <section className="section-anchor section-shell pb-12" id="contact">
      <div className="relative">
        <FadeUp delay={0.02}>
          <section className="mx-auto mt-10 mb-20 max-w-[980px] text-center md:mt-16 md:mb-24">
            <ContactEyebrow centered>CURRENT STATUS</ContactEyebrow>
            <h2 className="mx-auto mt-7 max-w-[900px] text-[50px] font-medium leading-[1.04] tracking-[-0.05em] text-ink sm:text-[58px] md:text-[72px]">
              Building. Learning. Shipping. Repeating.
            </h2>
            <p className="mx-auto mt-7 max-w-[720px] text-[18px] leading-[1.65] tracking-[-0.02em] text-ink-muted md:text-[16px]">
              I&apos;m currently obsessed with turning complex ideas into functional products. Searching for opportunities where I can break things, build them better, and learn from the smartest people in the room. Currently seeking internship opportunities.
            </p>
          </section>
        </FadeUp>

        <FadeUp delay={0.08}>
          <section className="mb-20 rounded-[16px] border border-hairline bg-surface-1 px-4 py-3 md:mb-24 md:px-5 md:py-4">
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              <ContactEyebrow>NOW BUILDING</ContactEyebrow>
              {NOW_BUILDING.map((item) => (
                <span
                  className="interactive-chip rounded-full border border-hairline bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink hover:bg-surface-3"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.12}>
          <section className="mx-auto mb-20 max-w-[980px] md:mb-24">
            <ContactEyebrow>OPEN TO OPPORTUNITIES</ContactEyebrow>
            <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-5">
              {OPPORTUNITY_CARDS.map((item) => (
                <OpportunityCard item={item} key={item.title} />
              ))}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.16}>
          <section className="mx-auto mb-20 max-w-[980px] md:mb-24">
            <ContactEyebrow>CURRENTLY BUILDING</ContactEyebrow>
            <p className="mt-1 text-[14px] text-ink-faint">Some of the projects occupying my brain right now.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CURRENT_BUILDS.map((item) => (
                <CurrentBuildCard item={item} key={item.title} />
              ))}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.2}>
          <section className="mb-20 md:mb-24">
            <div className="mx-auto max-w-[820px] text-center">
              <ContactEyebrow centered>OPERATING PROFILE</ContactEyebrow>
              <ul className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {PROFILE_SIGNALS.map((item) => (
                  <ProfileSignal item={item} key={item.label} />
                ))}
              </ul>
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.24}>
          <section className="mx-auto mb-24 max-w-[1080px]">
            <ContactEyebrow centered>WHY PEOPLE REACH OUT</ContactEyebrow>
            <div className="mt-5 grid gap-4 md:grid-cols-3 md:gap-5">
              {WHY_REACH_OUT.map((item) => (
                <WhyReachOutCard item={item} key={item.title} />
              ))}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.3}>
          <section className="my-28 text-center md:my-32">
            <p className="mx-auto mb-6 max-w-[820px] font-mono text-[14px] font-medium tracking-[0.03em] text-accent md:mb-8 md:text-[16px]">
              Some people collect hobbies. I collect projects.
            </p>
            <h2 className="mx-auto max-w-full text-[58px] font-medium leading-[1.04] tracking-[-0.055em] text-ink md:whitespace-nowrap md:text-[clamp(4.5rem,5.4vw,5rem)]">
              The next project could be yours.
            </h2>
            <h2 className="mx-auto mt-2 max-w-full text-[56px] font-medium leading-[1.02] tracking-[-0.055em] text-accent md:mt-4 md:text-[clamp(4.6rem,5.5vw,5.2rem)]">
              Let&apos;s build it together.
            </h2>
            <p className="mx-auto mt-12 max-w-[700px] font-mono text-[13px] font-medium leading-[1.6] tracking-[0.03em] text-ink-faint md:mt-18 md:text-[14px]">
              If your idea keeps you awake at night, we should probably talk.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap md:mt-14">
              <CTAButton href={emailHref} icon={Mail} primary>
                Email Me
              </CTAButton>
              <CTAButton href={linkedinHref} icon={Linkedin}>
                Connect on LinkedIn
              </CTAButton>
              <CTAButton href={githubHref}>View GitHub</CTAButton>
              {resumeHref ? <CTAButton href={resumeHref}>Download Resume</CTAButton> : <DisabledCTA>Download Resume</DisabledCTA>}
            </div>
          </section>
        </FadeUp>

        <FadeUp delay={0.34}>
          <footer className="flex flex-col gap-4 border-t border-hairline pt-8 font-mono text-[12px] font-medium tracking-[0.04em] text-ink-faint md:flex-row md:items-center md:justify-between">
            <p>Currently building the future one bug at a time.</p>
            <p>© 2025 Aaryan Kuchekar</p>
          </footer>
        </FadeUp>
      </div>
    </section>
  );
}
