import { TimelineCategory } from "@/types/timeline";

export const TIMELINE_STORAGE_KEY = "tripbook.timeline-items.v1";
export const PEOPLE_STORAGE_KEY = "tripbook.people-count.v1";

export const CATEGORY_META: Record<
  TimelineCategory,
  { label: string; badgeClass: string; accentClass: string }
> = {
  move: {
    label: "移動",
    badgeClass: "text-sky-200",
    accentClass: "text-sky-200",
  },
  meal: {
    label: "食事",
    badgeClass: "text-amber-200",
    accentClass: "text-amber-200",
  },
  sight: {
    label: "観光",
    badgeClass: "text-emerald-200",
    accentClass: "text-emerald-200",
  },
  stay: {
    label: "宿",
    badgeClass: "text-violet-200",
    accentClass: "text-violet-200",
  },
  activity: {
    label: "体験",
    badgeClass: "text-rose-200",
    accentClass: "text-rose-200",
  },
  shopping: {
    label: "買い物",
    badgeClass: "text-indigo-200",
    accentClass: "text-indigo-200",
  },
  other: {
    label: "その他",
    badgeClass: "text-slate-200",
    accentClass: "text-slate-200",
  },
};

export const CATEGORY_OPTIONS = (
  Object.keys(CATEGORY_META) as TimelineCategory[]
).map((key) => ({
  value: key,
  label: CATEGORY_META[key].label,
  badgeClass: CATEGORY_META[key].badgeClass,
}));

export const SUMMARY_CATEGORY_META = Object.fromEntries(
  (
    Object.entries(CATEGORY_META) as [
      TimelineCategory,
      (typeof CATEGORY_META)[TimelineCategory]
    ][]
  ).map(([key, meta]) => [
    key,
    { label: meta.label, accentClass: meta.accentClass },
  ])
) as Record<TimelineCategory, { label: string; accentClass: string }>;
