import { FiInbox, FiRepeat, FiMic, FiZap, FiExternalLink } from "react-icons/fi";
import { FormattedMessage } from "react-intl";
import { ArchitectureFigure, flowLayouts } from "../Architecture";
import { ArchitectureBlock, CaseHeader, Decisions, Phones, Stats } from "../parts";
import cabinet from "../../../assets/img/ielts/cabinet.webp";
import home from "../../../assets/img/ielts/home.webp";
import panel from "../../../assets/img/ielts/panel.webp";
import speaking from "../../../assets/img/ielts/speaking.webp";

const SITE_URL = "https://mansurbek-ielts.uz";

const STACK = ["Laravel 13", "PHP 8", "React 19", "TypeScript", "Inertia", "Astro", "Tailwind 4", "PostgreSQL 16", "Telegram Bot API", "Web Push", "PWA", "GitHub Actions"];

const BADGES = [
  { id: "ielts.badge", dot: "bg-lime" },
  { id: "wall.ielts.status", dot: "bg-cyan", pulse: true },
];

// Real screens with invented students.
const SCREENS = [
  { src: home, altId: "ielts.screen.home" },
  { src: cabinet, altId: "ielts.screen.cabinet" },
  { src: speaking, altId: "ielts.screen.speaking" },
  { src: panel, altId: "ielts.screen.panel" },
];

const STATS = [
  { value: 30, labelId: "ielts.stat.test" },
  { value: 6, labelId: "ielts.stat.steps" },
  { value: 265, labelId: "ielts.stat.tests" },
  { value: 98, labelId: "ielts.stat.speed" },
];

const DECISIONS = [
  { icon: FiInbox, titleId: "ielts.decision1.title", textId: "ielts.decision1.text" },
  { icon: FiRepeat, titleId: "ielts.decision2.title", textId: "ielts.decision2.text" },
  { icon: FiMic, titleId: "ielts.decision3.title", textId: "ielts.decision3.text" },
  { icon: FiZap, titleId: "ielts.decision4.title", textId: "ielts.decision4.text" },
];

const ARCH = flowLayouts({
  who: { id: "ielts.arch.who" },
  face: { label: "Astro + React", subId: "ielts.arch.face" },
  core: { label: "Laravel 13", subId: "ielts.arch.core" },
  store: { label: "PostgreSQL 16", subId: "ielts.arch.store" },
  left: { id: "ielts.arch.bot", subId: "ielts.arch.bot.sub" },
  right: { label: "PWA", subId: "ielts.arch.pwa" },
});

/** Case study: a personal IELTS platform for an English teacher (lazy chunk). */
export default function IeltsCase({ title }) {
  return (
    <div>
      <CaseHeader badges={BADGES} title={title} subtitleId="ielts.subtitle" textId="ielts.text" stack={STACK} />
      <Phones items={SCREENS}>
        <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
          <FiExternalLink size={18} aria-hidden="true" />
          <FormattedMessage id="ielts.open" />
        </a>
      </Phones>
      <Stats items={STATS} />
      <ArchitectureBlock>
        <ArchitectureFigure {...ARCH} altId="ielts.arch.alt" prefix="ie" />
      </ArchitectureBlock>
      <Decisions items={DECISIONS} />
    </div>
  );
}
