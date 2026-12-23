import { FiLock, FiCreditCard, FiClock, FiServer, FiExternalLink } from "react-icons/fi";
import { FormattedMessage } from "react-intl";
import { Stagger, StaggerItem } from "../../ui/motion";
import { ArchitectureFigure, flowLayouts } from "../Architecture";
import { ArchitectureBlock, CaseHeader, Decisions, Phones, Stats } from "../parts";
import site from "../../../assets/img/booking/site.webp";
import calendar from "../../../assets/img/booking/calendar.webp";
import today from "../../../assets/img/booking/today.webp";
import gps from "../../../assets/img/booking/gps.webp";

const RESORT_URL = "https://malibu-livadiya.ru";

const STACK = ["Laravel 13", "PHP 8", "React 19", "TypeScript", "Blade", "Tailwind 4", "MySQL", "Leaflet", "PWA", "GitHub Actions"];

const BADGES = [
  { id: "booking.badge", dot: "bg-lime" },
  { id: "booking.badge.live", dot: "bg-cyan", pulse: true },
];

// Real screens filled with invented guests and cars.
const SCREENS = [
  { src: site, altId: "booking.screen.site" },
  { src: calendar, altId: "booking.screen.calendar" },
  { src: today, altId: "booking.screen.today" },
  { src: gps, altId: "booking.screen.gps" },
];

const PROJECTS = [
  { titleId: "booking.resort.title", textId: "booking.resort.text", statusId: "booking.status.live", live: true, url: RESORT_URL },
  { titleId: "booking.cars.title", textId: "booking.cars.text", statusId: "booking.status.demo" },
  { titleId: "booking.tours.title", textId: "booking.tours.text", statusId: "booking.status.demo" },
];

const STATS = [
  { value: 3, labelId: "booking.stat.days" },
  { value: 30, suffix: "%", labelId: "booking.stat.prepay" },
  { value: 50, labelId: "booking.stat.tests" },
  { value: 3, labelId: "booking.stat.kinds" },
];

const DECISIONS = [
  { icon: FiLock, titleId: "booking.decision1.title", textId: "booking.decision1.text" },
  { icon: FiCreditCard, titleId: "booking.decision2.title", textId: "booking.decision2.text" },
  { icon: FiClock, titleId: "booking.decision3.title", textId: "booking.decision3.text" },
  { icon: FiServer, titleId: "booking.decision4.title", textId: "booking.decision4.text" },
];

const ARCH = flowLayouts({
  who: { id: "booking.arch.who" },
  face: { id: "booking.arch.face", subId: "booking.arch.face.sub" },
  core: { label: "Laravel 13", subId: "booking.arch.core" },
  store: { label: "MySQL", subId: "booking.arch.store" },
  left: { id: "booking.arch.cabinet", subId: "booking.arch.cabinet.sub" },
  right: { id: "booking.arch.pay", subId: "booking.arch.pay.sub" },
});

/** Case study: three booking systems, one live and two demos (lazy chunk). */
export default function BookingCase({ title }) {
  return (
    <div>
      <CaseHeader badges={BADGES} title={title} subtitleId="booking.subtitle" textId="booking.text" stack={STACK} />
      <Phones items={SCREENS} />

      <Stagger as="ul" className="mt-16 grid gap-3 sm:gap-4 md:grid-cols-3">
        {PROJECTS.map(({ titleId, textId, statusId, live, url }) => (
          <StaggerItem as="li" key={titleId} className="card flex flex-col p-6">
            <p className="flex items-center gap-2 text-[13px] font-medium">
              <span className={`h-2 w-2 rounded-full ${live ? "bg-lime ring-1 ring-ink/20" : "bg-cyan"}`} aria-hidden="true" />
              <FormattedMessage id={statusId} />
            </p>
            <h4 className="mt-3 font-display text-lg font-semibold">
              <FormattedMessage id={titleId} />
            </h4>
            <p className="mt-2 leading-relaxed text-muted">
              <FormattedMessage id={textId} />
            </p>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 text-sm font-semibold text-accent-ink underline decoration-current/30 underline-offset-4 hover:decoration-current"
              >
                {new URL(url).host}
                <FiExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </StaggerItem>
        ))}
      </Stagger>

      <Stats items={STATS} />
      <ArchitectureBlock>
        <ArchitectureFigure {...ARCH} altId="booking.arch.alt" prefix="bk" />
      </ArchitectureBlock>
      <Decisions items={DECISIONS} />
    </div>
  );
}
