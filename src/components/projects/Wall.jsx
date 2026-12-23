import { FormattedMessage, useIntl } from "react-intl";
import { Reveal, Stagger, StaggerItem } from "../ui/motion";
import { CASES, hashOf } from "./cases";
import ieltsHome from "../../assets/img/ielts/home.webp";
import ieltsSpeaking from "../../assets/img/ielts/speaking.webp";
import schoolGrowth from "../../assets/img/school/growth.webp";
import schoolSchedule from "../../assets/img/school/schedule.webp";
import bookingSite from "../../assets/img/booking/site.webp";
import bookingToday from "../../assets/img/booking/today.webp";
import botajonSharlar from "../../assets/img/botajon/sharlar.webp";
import botajonPazl from "../../assets/img/botajon/pazl.webp";

// The two desktop covers are captured from the mockups in every language.
const DESKTOP = import.meta.glob("../../assets/img/covers/*.webp", { eager: true, import: "default" });

/** A laptop-sized screen that runs off the bottom edge of the card. */
function DesktopCover({ name }) {
  const { locale } = useIntl();
  return (
    <img
      src={DESKTOP[`../../assets/img/covers/${name}-${locale}.webp`]}
      alt=""
      width="1100"
      height="698"
      loading="lazy"
      decoding="async"
      className="absolute left-6 top-6 w-[calc(100%-1.5rem)] max-w-none rounded-tl-xl border-l border-t border-line transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:left-10 sm:top-9 sm:w-[calc(100%-2.5rem)]"
    />
  );
}

/** Two phones side by side, cut by the bottom edge of the card. */
function PhonesCover({ front, back }) {
  return (
    <div className="absolute inset-x-0 top-7 flex justify-center gap-4 px-6 sm:top-9">
      {[front, back].map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          width="585"
          height="1266"
          loading="lazy"
          decoding="async"
          className={`h-auto w-[44%] max-w-[190px] self-start rounded-[1.35rem] border-4 border-[#0E1117] bg-[#0E1117] transition-transform duration-500 ease-out ${
            i ? "mt-9 group-hover:-translate-y-3" : "group-hover:-translate-y-1.5"
          }`}
        />
      ))}
    </div>
  );
}

const WAVE = [10, 22, 34, 18, 44, 28, 52, 36, 20, 40, 26, 48, 30, 14, 24, 10];

/** Voxly has no window to show: a key, a voice and the text it becomes. */
function VoiceCover() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6">
      <svg viewBox="0 0 188 56" className="h-14 w-auto text-accent-ink" fill="currentColor">
        {WAVE.map((h, i) => (
          <rect key={i} x={i * 12} y={(56 - h) / 2} width="6" height={h} rx="3" />
        ))}
      </svg>
      <p className="w-full max-w-[280px] rounded-2xl border border-line bg-surface px-4 py-3 text-[13px] leading-snug">
        <FormattedMessage id="voxly.demo.phrase" />
        <span className="ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 bg-accent-ink" />
      </p>
    </div>
  );
}

const COVERS = {
  crm: <DesktopCover name="crm" />,
  ielts: <PhonesCover front={ieltsHome} back={ieltsSpeaking} />,
  school: <PhonesCover front={schoolGrowth} back={schoolSchedule} />,
  stanford: <DesktopCover name="stanford" />,
  booking: <PhonesCover front={bookingSite} back={bookingToday} />,
  botajon: <PhonesCover front={botajonSharlar} back={botajonPazl} />,
  voxly: <VoiceCover />,
};

function Card({ project, title }) {
  const { key, load, live, statusId, roleId, textId, stack } = project;
  return (
    // The whole card is clickable through the heading link's ::after layer.
    <article
      onPointerEnter={load}
      className="card gradient-border group relative flex h-full flex-col rounded-panel transition-shadow duration-300 hover:shadow-glow-soft"
    >
      <div aria-hidden="true" className="relative h-60 overflow-hidden rounded-t-[27px] bg-surface-2 sm:h-72">
        {COVERS[key]}
      </div>
      <div className="flex flex-1 flex-col border-t border-line p-6 sm:p-7">
        <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
          <span className={`h-2 w-2 shrink-0 rounded-full ${live ? "bg-lime ring-1 ring-ink/20" : "bg-cyan"}`} aria-hidden="true" />
          <FormattedMessage id={statusId} />
        </p>
        <h3 className="mt-3 font-display text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
          <a href={hashOf(key)} onFocus={load} className="after:absolute after:inset-0 after:z-10 after:rounded-panel">
            {title}
          </a>
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          <FormattedMessage id={textId} />
        </p>
        <p className="mt-auto pt-6 text-[13px] leading-relaxed text-muted">
          <span className="font-semibold text-ink">
            <FormattedMessage id={roleId} />
          </span>
          <span className="block">{stack}</span>
        </p>
      </div>
    </article>
  );
}

/** All projects at a glance: what it is, who uses it, what I did, what it runs on. */
export default function Wall({ titles }) {
  return (
    <>
      <Reveal className="max-w-3xl">
        <h2 className="eyebrow">
          03 · <FormattedMessage id="nav.projects" />
        </h2>
        <p className="h2 mt-4 text-balance">
          <FormattedMessage id="projects.title" />
        </p>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          <FormattedMessage id="wall.lead" />
        </p>
      </Reveal>

      <Stagger as="ul" gap={0.05} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {CASES.map((project, i) => (
          <StaggerItem
            as="li"
            key={project.key}
            // Seven cards in two columns: the last one takes the full row.
            className={`${project.span} ${i === CASES.length - 1 ? "md:col-span-2" : ""}`}
          >
            <Card project={project} title={titles[project.key]} />
          </StaggerItem>
        ))}
      </Stagger>
    </>
  );
}
