import { FiTrendingUp, FiBell, FiMonitor, FiUsers } from "react-icons/fi";
import { ArchitectureFigure, flowLayouts } from "../Architecture";
import { ArchitectureBlock, CaseHeader, Decisions, Phones, Stats } from "../parts";
import growth from "../../../assets/img/school/growth.webp";
import home from "../../../assets/img/school/home.webp";
import schedule from "../../../assets/img/school/schedule.webp";

const STACK = ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "React", "Vite", "React Native", "Expo", "Telegraf", "Railway"];

const BADGES = [
  { id: "school.badge", dot: "bg-lime" },
  { id: "wall.school.status", dot: "bg-cyan", pulse: true },
];

// The app in its preview mode: every name and number is invented.
const SCREENS = [
  { src: growth, altId: "school.screen.growth", width: 393, height: 613 },
  { src: home, altId: "school.screen.home", width: 393, height: 613 },
  { src: schedule, altId: "school.screen.schedule", width: 585, height: 913 },
];

const STATS = [
  { value: 4, labelId: "school.stat.repos" },
  { value: 160, suffix: "+", labelId: "school.stat.changes" },
  { value: 5, labelId: "school.stat.features" },
  { value: 3, labelId: "school.stat.weeks" },
];

const DECISIONS = [
  { icon: FiTrendingUp, titleId: "school.decision1.title", textId: "school.decision1.text" },
  { icon: FiBell, titleId: "school.decision2.title", textId: "school.decision2.text" },
  { icon: FiMonitor, titleId: "school.decision3.title", textId: "school.decision3.text" },
  { icon: FiUsers, titleId: "school.decision4.title", textId: "school.decision4.text" },
];

const ARCH = flowLayouts({
  who: { id: "school.arch.who" },
  face: { label: "React · React Native", subId: "school.arch.face" },
  core: { label: "Express + Prisma", sub: "TypeScript · Railway" },
  store: { label: "PostgreSQL", subId: "school.arch.store" },
  left: { id: "school.arch.bot", subId: "school.arch.bot.sub" },
  right: { id: "school.arch.kiosk", subId: "school.arch.kiosk.sub" },
});

/** Case study: joining another team's school CRM and mobile app (lazy chunk). */
export default function SchoolCase({ title }) {
  return (
    <div>
      <CaseHeader badges={BADGES} title={title} subtitleId="school.subtitle" textId="school.text" stack={STACK} />
      <Phones items={SCREENS} />
      <Stats items={STATS} />
      <ArchitectureBlock>
        <ArchitectureFigure {...ARCH} altId="school.arch.alt" prefix="sc" />
      </ArchitectureBlock>
      <Decisions items={DECISIONS} />
    </div>
  );
}
