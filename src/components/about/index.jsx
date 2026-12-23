import { FiFileText } from "react-icons/fi";
import { FormattedMessage, useIntl } from "react-intl";
import { Reveal, Stagger, StaggerItem } from "../ui/motion";
import Counter from "../ui/counter";

// Numbers are locale-independent; only the labels are translated.
const STATS = [
  { value: 6, labelId: "about.stat.live" },
  { value: 1200, suffix: "+", labelId: "about.stat.tests" },
  { value: 250, prefix: "~", labelId: "about.stat.students" },
  { value: 3, suffix: "+", labelId: "about.stat.school" },
];

// Files in public/cv; the Uzbek page links the Russian CV.
const CV = {
  ru: "/cv/Farkhod-Nomonov-CV-ru.pdf",
  en: "/cv/Farkhod-Nomonov-CV-en.pdf",
  uz: "/cv/Farkhod-Nomonov-CV-ru.pdf",
};

function About() {
  const { locale } = useIntl();
  return (
    <section id="about" className="section">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <h2 className="eyebrow">
            01 · <FormattedMessage id="nav.about" />
          </h2>
          <p className="h2 mt-4">
            <FormattedMessage id="about.title" />
          </p>
          <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
            <FormattedMessage id="about.text" />
          </p>
          <a href={CV[locale]} target="_blank" rel="noopener" className="btn-ghost mt-8">
            <FiFileText size={18} aria-hidden="true" />
            <FormattedMessage id="about.cv" />
          </a>
        </Reveal>

        <Stagger as="dl" className="grid grid-cols-2 gap-3 self-end sm:gap-4 lg:col-span-5">
          {STATS.map((stat) => (
            <StaggerItem
              key={stat.labelId}
              className="card flex min-h-40 flex-col justify-between p-5 transition-shadow duration-300 hover:shadow-glow-soft sm:p-6"
            >
              <dt className="order-2 mt-6 text-sm leading-snug text-muted">
                <FormattedMessage id={stat.labelId} />
              </dt>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <Counter {...stat} />
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default About;
