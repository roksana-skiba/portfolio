"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  categories,
  categoryOrder,
  isCategoryKey,
  projects,
  type CategoryKey,
} from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = CategoryKey | "all";

const counts = Object.fromEntries(
  categoryOrder.map((key) => [key, projects.filter((p) => p.categories.includes(key)).length]),
) as Record<CategoryKey, number>;

const active = categoryOrder.filter((key) => counts[key] > 0);
const soon = categoryOrder.filter((key) => counts[key] === 0);

/** Category sidebar + project grid. The chosen category lives in the URL (?category=ux). */
export function WorkBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const raw = params.get("category");
  const current: Filter = isCategoryKey(raw) && counts[raw] > 0 ? raw : "all";
  const shown =
    current === "all" ? projects : projects.filter((p) => p.categories.includes(current));

  function pick(next: Filter) {
    const url = next === "all" ? pathname : `${pathname}?category=${next}`;
    router.replace(url, { scroll: false });
  }

  return <WorkLayout current={current} shown={shown.length} onPick={pick} list={shown} />;
}

/** Same layout without URL state: used as the server-rendered fallback (all projects). */
export function WorkBrowserFallback() {
  return <WorkLayout current="all" shown={projects.length} list={projects} />;
}

type LayoutProps = {
  current: Filter;
  shown: number;
  list: typeof projects;
  onPick?: (next: Filter) => void;
};

function WorkLayout({ current, list, onPick }: LayoutProps) {
  const options: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All projects", count: projects.length },
    ...active.map((key) => ({ key, label: categories[key], count: counts[key] })),
  ];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
      <aside aria-label="Filter projects by category" className="lg:sticky lg:top-24">
        <p className="mb-3.5 label">Categories</p>
        <div className="flex flex-wrap gap-1 lg:block">
          {options.map((option) => {
            const on = option.key === current;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={on}
                onClick={() => onPick?.(option.key)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3.5 py-3 text-left text-[15px] leading-none font-medium transition-colors lg:mb-1 lg:w-full ${
                  on ? "bg-paper text-ink" : "text-paper hover:outline hover:outline-[#3a3a38]"
                }`}
              >
                <span>{option.label}</span>
                <span className="font-mono text-xs opacity-70">
                  {String(option.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {soon.length > 0 ? (
          <>
            <p className="mt-7 mb-2.5 border-t border-line pt-4 label">Coming next</p>
            <ul>
              {soon.map((key) => (
                <li
                  key={key}
                  className="flex items-center justify-between px-3.5 py-2.5 text-[15px] text-[#8a8a83]"
                >
                  <span>{categories[key]}</span>
                  <span className="rounded-full border border-[#3a3a38] px-2 py-0.5 font-mono text-[11px]">
                    Soon
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </aside>

      <div>
        <p className="sr-only" role="status" aria-live="polite">
          {list.length} {list.length === 1 ? "project" : "projects"} shown
        </p>
        <div className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:gap-y-[52px]">
          {list.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
