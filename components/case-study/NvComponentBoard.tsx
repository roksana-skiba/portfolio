"use client";

import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import s from "./nv.module.css";

type Theme = "dark" | "light";
type Mark = null | "know" | "review";

const STATES = ["Default", "Hover", "Focus", "Disabled", "Loading"] as const;
const VARIANTS = [
  ["Primary", s.primary],
  ["Secondary", s.secondary],
  ["Ghost", s.ghost],
] as const;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t pt-4" style={{ borderColor: "var(--nv-line)" }}>
      <p className={s.groupLabel}>{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Button({ variant, state }: { variant: string; state: (typeof STATES)[number] }) {
  const cls = [
    s.btn,
    variant,
    state === "Hover" && s.hover,
    state === "Focus" && s.focus,
    state === "Disabled" && s.disabled,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls} aria-disabled={state === "Disabled" || undefined}>
      {state === "Loading" ? <span className={s.spinner} /> : null}
      Zacznij
    </span>
  );
}

function Flashcard() {
  const [back, setBack] = useState(false);
  const [mark, setMark] = useState<Mark>(null);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const k = e.key.toLowerCase();
    if (k === " " || k === "enter") {
      e.preventDefault();
      setBack((b) => !b);
    } else if (k === "k") setMark("know");
    else if (k === "n") setMark("review");
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={back}
        aria-label={`Flashcard: deadline. ${back ? "Showing translation: termin." : "Press Space to flip, K for I know, N for I don't know."}`}
        onClick={() => setBack((b) => !b)}
        onKeyDown={onKey}
        className={`${s.card} ${mark === "know" ? s.cardKnown : ""} ${mark === "review" ? s.cardReview : ""}`}
      >
        <div className={s.cardTop}>
          <span>B1 · Praca</span>
          <span>13 / 39</span>
        </div>
        <div className={s.cardRule} />
        {back ? (
          <>
            <p className={s.word}>termin</p>
            <p className={s.phon}>deadline</p>
          </>
        ) : (
          <>
            <p className={s.word}>deadline</p>
            <p className={s.phon}>/ˈded.laɪn/</p>
          </>
        )}
        {mark ? (
          <span
            className={s.stamp}
            style={
              mark === "know"
                ? { background: "#e8f5ee", color: "#1f7a4c" }
                : { background: "#fdecee", color: "#b53012" }
            }
          >
            {mark === "know" ? "✓ znam" : "→ do powtórek"}
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px]">
        <span className="flex items-center gap-1.5">
          <span className={s.key}>Spacja</span> odwróć
        </span>
        <button type="button" className="flex items-center gap-1.5" onClick={() => setMark("know")}>
          <span className={s.key}>K</span> znam
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5"
          onClick={() => setMark("review")}
        >
          <span className={s.key}>N</span> nie znam
        </button>
        {mark || back ? (
          <button
            type="button"
            className={`${s.reset} ml-auto`}
            onClick={() => {
              setBack(false);
              setMark(null);
            }}
          >
            reset
          </button>
        ) : null}
      </div>
      <p role="status" className={`${s.groupLabel} mt-2 min-h-4`}>
        {mark === "review"
          ? "Added to review: it comes back until you know it."
          : mark === "know"
            ? "Marked as known."
            : ""}
      </p>
    </div>
  );
}

export function NvComponentBoard() {
  const [theme, setTheme] = useState<Theme>("dark");

  return (
    <figure>
      <div data-theme={theme} className={`${s.board} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={s.groupLabel}>Next Verse · components, live from tokens v2</p>
          <div className={s.switch} role="group" aria-label="Theme">
            <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
              Dark
            </button>
            <button
              type="button"
              aria-pressed={theme === "light"}
              onClick={() => setTheme("light")}
            >
              Light
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-6">
          <Group title="Button · Variant × State">
            <div aria-hidden className="overflow-x-auto pb-1">
              <div className="grid min-w-[640px] grid-cols-[72px_repeat(5,1fr)] items-center gap-x-2 gap-y-3">
                <span />
                {STATES.map((st) => (
                  <span key={st} className={s.groupLabel}>
                    {st}
                  </span>
                ))}
                {VARIANTS.map(([name, cls]) => (
                  <div key={name} className="contents">
                    <span className={s.groupLabel}>{name}</span>
                    {STATES.map((st) => (
                      <Button key={st} variant={cls} state={st} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Group>

          <div className="grid gap-6 md:grid-cols-2">
            <Group title="Flashcard · try it: click or Space, then K / N">
              <Flashcard />
            </Group>
            <Group title="Quiz option · State">
              <div aria-hidden className="grid gap-2">
                {[
                  ["Default", ""],
                  ["Hover", s.optHover],
                  ["Focus", s.optFocus],
                  ["Selected", s.optSelected],
                  ["Correct", s.optCorrect],
                  ["Wrong", s.optWrong],
                ].map(([st, cls], i) => (
                  <div key={st} className={`${s.option} ${cls}`}>
                    <span className={s.key}>{(i % 4) + 1}</span>
                    <span className="flex-1">termin</span>
                    <span className={s.groupLabel} style={{ color: "inherit" }}>
                      {st === "Correct" ? "✓ " : st === "Wrong" ? "✗ " : ""}
                      {st}
                    </span>
                  </div>
                ))}
              </div>
            </Group>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Group title="Level chip · ramp A1–C2 and states">
              <div aria-hidden className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    ["A1", "#EC5D3D"],
                    ["A2", "#F27A43"],
                    ["B1", "#F7984B"],
                    ["B2", "#FBB453"],
                    ["C1", "#FDCB5C"],
                    ["C2", "#FFDF6B"],
                  ].map(([l, c]) => (
                    <span key={l} className={s.chip} style={{ background: c }}>
                      {l}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`${s.chip} ${s.chipDefault}`}>B2</span>
                  <span className={`${s.chip} ${s.chipActive}`}>B2</span>
                  <span className={`${s.chip} ${s.chipDone}`}>B2 ✓</span>
                  <span className={`${s.chip} ${s.chipLocked}`}>🔒 B2</span>
                  <span className={s.pro}>● PRO</span>
                </div>
                <p className={s.groupLabel}>Default · Active · Completed · Locked · Pro badge</p>
              </div>
            </Group>
            <Group title="Progress bar">
              <div aria-hidden className="space-y-3">
                {[
                  ["A1", 300, 300],
                  ["B1", 187, 500],
                  ["B2", 0, 600],
                ].map(([l, v, max]) => (
                  <div key={l as string}>
                    <div className="flex justify-between text-[12px]">
                      <span>Poziom {l}</span>
                      <span className={s.mono} style={{ color: "var(--nv-fg2)" }}>
                        {v} / {max} słów
                      </span>
                    </div>
                    <div className={`${s.track} mt-1.5`}>
                      <div
                        className={s.fill}
                        style={{ width: `${((v as number) / (max as number)) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Group>
          </div>

          <Group title="Input · State">
            <div aria-hidden className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Default", "", "Użyjemy go tylko do logowania.", false],
                ["Focus", s.inputFocus, "Użyjemy go tylko do logowania.", false],
                ["Error", s.inputError, "Wpisz poprawny adres e-mail.", true],
                ["Disabled", s.inputDisabled, "Użyjemy go tylko do logowania.", false],
              ].map(([st, cls, hint, err]) => (
                <div key={st as string} className={s.field}>
                  <span className={s.groupLabel}>{st as string}</span>
                  <p className="mt-1 text-[13px] font-semibold">E-mail</p>
                  <div
                    className={`${s.input} ${cls}`}
                    aria-disabled={st === "Disabled" || undefined}
                  >
                    ola@przyklad.pl
                  </div>
                  <p className={`${s.hint} ${err ? s.hintError : ""}`}>{hint as string}</p>
                </div>
              ))}
            </div>
          </Group>
        </div>
      </div>
      <figcaption className="mt-3 label">
        Rebuilt here in code from the same tokens: switch the theme, flip the card
      </figcaption>
    </figure>
  );
}
