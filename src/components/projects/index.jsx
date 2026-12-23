import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FormattedMessage } from "react-intl";
import { CASES, WALL_HASH, hashOf, useTitles } from "./cases";
import Wall from "./Wall";

const EASE = [0.22, 1, 0.36, 1];

// Every case study is its own chunk; a card starts loading it on hover/focus.
const VIEWS = Object.fromEntries(CASES.map(({ key, load }) => [key, lazy(load)]));

/** The case named by the URL, null for the wall, undefined for other anchors. */
function caseFromHash() {
  const { hash } = window.location;
  if (hash === "" || hash === WALL_HASH) return null;
  return CASES.find((c) => hashOf(c.key) === hash)?.key;
}

const jump = (el, block) => el?.scrollIntoView({ block, behavior: "instant" });

function AllProjects() {
  return (
    <a href={WALL_HASH} className="btn-ghost group">
      <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
      <FormattedMessage id="wall.back" />
    </a>
  );
}

/**
 * Projects (rendered inside section#projects in Home): a wall of all projects,
 * and the case study the visitor opened in its place. The URL hash is the
 * state, so links can be shared and the browser's Back returns to the wall.
 */
export default function Projects() {
  const reduce = useReducedMotion();
  const titles = useTitles();
  // Starts on the wall, like the prerendered HTML; a direct link to a case
  // switches after mount.
  const [open, setOpen] = useState(null);
  const caseRef = useRef(null);
  const wallRef = useRef(null);
  // The last opened case: its card is where the visitor lands on the way back.
  const lastRef = useRef(null);
  // Set when a menu link asks for the section itself, not for that card.
  const toTopRef = useRef(false);

  useEffect(() => {
    const sync = () => {
      const next = caseFromHash();
      if (next !== undefined) setOpen(next);
    };
    const onClick = (e) => {
      const link = e.target.closest?.(`a[href^="${WALL_HASH}"]`);
      if (!link) return;
      toTopRef.current = link.hash === WALL_HASH && !link.closest(WALL_HASH);
      // A link to the case that is already open changes no hash, so go there here.
      if (link.hash === window.location.hash) jump(caseRef.current, "start");
    };
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Opening a case is like opening a page: start at its top, focus included.
  // "All projects" and the browser's Back return to the card they came from.
  useEffect(() => {
    if (open) {
      lastRef.current = open;
      jump(caseRef.current, "start");
      caseRef.current?.focus({ preventScroll: true });
    } else if (lastRef.current && !toTopRef.current) {
      const link = wallRef.current?.querySelector(`a[href="${hashOf(lastRef.current)}"]`);
      jump(link?.closest("li"), "center");
      link?.focus({ preventScroll: true });
    }
    toTopRef.current = false;
  }, [open]);

  if (!open) {
    return (
      <div ref={wallRef} className="container-site">
        <Wall titles={titles} />
      </div>
    );
  }

  const View = VIEWS[open];
  const next = CASES[(CASES.findIndex((c) => c.key === open) + 1) % CASES.length];

  return (
    <div className="container-site">
      <div ref={caseRef} tabIndex={-1} role="group" aria-label={titles[open]} className="scroll-mt-28 !outline-none">
        <AllProjects />
        <m.div
          key={open}
          className="mt-10 sm:mt-14"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Suspense fallback={<div className="min-h-screen" />}>
            <View title={titles[open]} />
          </Suspense>
        </m.div>
      </div>

      <nav className="mt-20 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between">
        <AllProjects />
        <a
          href={hashOf(next.key)}
          onPointerEnter={next.load}
          onFocus={next.load}
          className="btn-primary group h-auto min-h-12 py-3 text-center"
        >
          <span>
            <FormattedMessage id="wall.next" values={{ title: titles[next.key] }} />
          </span>
          <FiArrowRight className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
