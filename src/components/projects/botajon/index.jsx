import { FormattedMessage, useIntl } from "react-intl";
import { FiSlash, FiMic, FiWifiOff, FiTrendingUp, FiExternalLink } from "react-icons/fi";
import { Reveal, Stagger, StaggerItem } from "../../ui/motion";
import { ArchitectureFigure } from "../Architecture";
import { ArchitectureBlock, CaseHeader, Decisions, Stats } from "../parts";
import home from "../../../assets/img/botajon/home.webp";
import sharlar from "../../../assets/img/botajon/sharlar.webp";
import shakllar from "../../../assets/img/botajon/shakllar.webp";
import pazl from "../../../assets/img/botajon/pazl.webp";

export const BOTAJON_URL = "https://botajon.uz";
const HOST = new URL(BOTAJON_URL).host;

const STACK = ["React 19", "TypeScript", "Vite", "PWA", "Service Worker", "Web Audio API", "SVG", "ElevenLabs", "Vercel"];

const BADGES = [
  { id: "botajon.badge", dot: "bg-lime" },
  { id: "botajon.badge.live", dot: "bg-cyan", pulse: true },
];

const STATS = [
  { value: 21, labelId: "botajon.stat.games" },
  { value: 3, labelId: "botajon.stat.langs" },
  { value: 430, suffix: "+", labelId: "botajon.stat.phrases" },
  { value: 0, labelId: "botajon.stat.ads" },
];

// Real screenshots of the game (phone, 390 × 844).
const SCREENS = [
  { src: home, altId: "botajon.screen.home" },
  { src: sharlar, altId: "botajon.screen.sharlar" },
  { src: shakllar, altId: "botajon.screen.shakllar" },
  { src: pazl, altId: "botajon.screen.pazl" },
];

const DECISIONS = [
  { icon: FiSlash, titleId: "botajon.decision1.title", textId: "botajon.decision1.text" },
  { icon: FiMic, titleId: "botajon.decision2.title", textId: "botajon.decision2.text" },
  { icon: FiWifiOff, titleId: "botajon.decision3.title", textId: "botajon.decision3.text" },
  { icon: FiTrendingUp, titleId: "botajon.decision4.title", textId: "botajon.decision4.text" },
];

// Same diagram language as the other cases (see Architecture.jsx).
const ARCH_DESKTOP = {
  width: 1100,
  height: 330,
  nodes: [
    { id: "botajon.arch.touch", x: 0, y: 92, w: 170, h: 66 },
    { label: "React", subId: "botajon.arch.shell", x: 240, y: 92, w: 210, h: 66 },
    { id: "botajon.arch.games", subId: "botajon.arch.games.sub", x: 530, y: 75, w: 240, h: 100, main: true },
    { id: "botajon.arch.sound", x: 850, y: 92, w: 250, h: 66 },
    { label: "Service Worker", subId: "botajon.arch.offline", x: 380, y: 260, w: 220, h: 66 },
    { label: "Vercel CDN", sub: HOST, x: 700, y: 260, w: 220, h: 66 },
  ],
  segments: [
    [170, 125, 240, 125],
    [450, 125, 530, 125],
    [770, 125, 850, 125],
    [650, 175, 650, 220],
    [490, 220, 650, 220, true],
    [650, 220, 810, 220],
    [490, 220, 490, 260],
    [810, 220, 810, 260],
  ],
};

const ARCH_MOBILE = {
  width: 340,
  height: 470,
  nodes: [
    { id: "botajon.arch.touch", x: 60, y: 0, w: 220, h: 52 },
    { label: "React", subId: "botajon.arch.shell", x: 60, y: 92, w: 220, h: 52 },
    { id: "botajon.arch.games", subId: "botajon.arch.games.sub", x: 40, y: 184, w: 260, h: 70, main: true },
    { id: "botajon.arch.sound", x: 60, y: 294, w: 220, h: 52 },
    { label: "Service Worker", subId: "botajon.arch.offline", x: 5, y: 410, w: 160, h: 56, small: true },
    { label: "Vercel CDN", sub: HOST, x: 175, y: 410, w: 160, h: 56, small: true },
  ],
  segments: [
    [170, 52, 170, 92],
    [170, 144, 170, 184],
    [170, 254, 170, 294],
    [14, 219, 40, 219, true],
    [14, 219, 14, 380],
    [14, 380, 255, 380],
    [85, 380, 85, 410],
    [255, 380, 255, 410],
  ],
};

/** Case study: Boʻtajon, free learning games for toddlers (lazy chunk). */
export default function BotajonCase() {
  const intl = useIntl();
  return (
    <div>
      <CaseHeader badges={BADGES} title="Boʻtajon" subtitleId="botajon.subtitle" textId="botajon.text" stack={STACK} />

      {/* Phone screenshots: a swipeable row on phones, four in a row on wide screens. */}
      <Reveal className="mt-16 sm:mt-20">
        <Stagger
          as="ul"
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0"
        >
          {SCREENS.map(({ src, altId }) => (
            <StaggerItem as="li" key={altId} className="w-[62%] shrink-0 snap-center sm:w-auto">
              <figure className="card overflow-hidden rounded-[2rem] p-2">
                <img
                  src={src}
                  alt={intl.formatMessage({ id: altId })}
                  width="390"
                  height="844"
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[1.5rem]"
                />
              </figure>
              <p className="mt-3 text-center text-sm text-muted">
                <FormattedMessage id={altId} />
              </p>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={BOTAJON_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FiExternalLink size={18} aria-hidden="true" />
            <FormattedMessage id="botajon.play" />
          </a>
        </div>
      </Reveal>

      <Stats items={STATS} />

      <ArchitectureBlock>
        <ArchitectureFigure desktop={ARCH_DESKTOP} mobile={ARCH_MOBILE} altId="botajon.arch.alt" prefix="bj" />
      </ArchitectureBlock>

      <Decisions items={DECISIONS} />
    </div>
  );
}
