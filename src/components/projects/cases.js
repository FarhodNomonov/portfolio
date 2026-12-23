import { useIntl } from "react-intl";
import { CLIENT_NAME } from "../../data/crm";

/**
 * Every project on the site, in the order the wall shows them. `load` returns
 * the case study's own chunk, `span` is the card's width on the 12-column
 * wall. Each case has a hash, so a direct link opens it: /#projects-crm.
 * `live` marks systems real people use now; the rest say what they are.
 */
export const CASES = [
  {
    key: "crm",
    load: () => import("./crm"),
    span: "lg:col-span-7",
    live: true,
    statusId: "wall.crm.status",
    roleId: "wall.role.solo",
    textId: "wall.crm.text",
    stack: "Laravel · React · PostgreSQL",
  },
  {
    key: "ielts",
    load: () => import("./ielts"),
    span: "lg:col-span-5",
    live: true,
    statusId: "wall.ielts.status",
    roleId: "wall.role.solo",
    textId: "wall.ielts.text",
    stack: "Laravel · React · Astro",
  },
  {
    key: "school",
    load: () => import("./school"),
    span: "lg:col-span-5",
    live: true,
    statusId: "wall.school.status",
    roleId: "wall.role.team",
    textId: "wall.school.text",
    stack: "TypeScript · React Native · Prisma",
  },
  {
    key: "stanford",
    load: () => import("./StanfordCase"),
    span: "lg:col-span-7",
    live: true,
    statusId: "wall.stanford.status",
    roleId: "wall.role.solo",
    textId: "wall.stanford.text",
    stack: "Laravel · React · PostgreSQL · Redis",
  },
  {
    key: "booking",
    load: () => import("./booking"),
    span: "lg:col-span-4",
    live: true,
    statusId: "wall.booking.status",
    roleId: "wall.role.solo",
    textId: "wall.booking.text",
    stack: "Laravel · React · MySQL",
  },
  {
    key: "botajon",
    load: () => import("./botajon"),
    span: "lg:col-span-4",
    live: true,
    statusId: "wall.botajon.status",
    roleId: "wall.role.solo",
    textId: "wall.botajon.text",
    stack: "React · TypeScript · PWA",
  },
  {
    key: "voxly",
    load: () => import("./voxly"),
    span: "lg:col-span-4",
    live: false,
    statusId: "wall.voxly.status",
    roleId: "wall.role.opensource",
    textId: "wall.voxly.text",
    stack: "Swift · C++ · whisper.cpp",
  },
];

export const WALL_HASH = "#projects";
export const hashOf = (key) => `${WALL_HASH}-${key}`;

/** Project names for the current language, keyed like CASES. */
export function useTitles() {
  const intl = useIntl();
  const t = (id, values) => intl.formatMessage({ id }, values);
  return {
    crm: CLIENT_NAME ? t("crm.title.client", { client: CLIENT_NAME }) : t("crm.title"),
    ielts: t("ielts.title"),
    school: t("school.title"),
    stanford: "Stanford Weekly Test",
    booking: t("booking.title"),
    botajon: "Boʻtajon",
    voxly: "Voxly",
  };
}
