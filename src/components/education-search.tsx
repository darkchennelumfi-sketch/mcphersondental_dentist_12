"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { faqs } from "@/lib/content";

export function EducationSearch() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query), 150);
    return () => window.clearTimeout(timer);
  }, [query]);

  const needle = debounced.trim().toLowerCase();
  const results = needle
    ? faqs.filter((faq) =>
        `${faq.question} ${faq.answer} ${faq.group}`
          .toLowerCase()
          .includes(needle),
      )
    : faqs;

  return (
    <div>
      <div className="relative max-w-xl">
        <label htmlFor="education-search" className="sr-only">
          Search dental education topics
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-pine-900/40"
          aria-hidden="true"
        />
        <Input
          id="education-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search topics, e.g. flossing or insurance"
          className="h-13 rounded-full bg-white pl-11 pr-4"
          autoComplete="off"
        />
      </div>

      <p className="mt-4 text-[12px] font-semibold text-ink-500" aria-live="polite">
        {results.length} {results.length === 1 ? "topic" : "topics"}
        {needle ? ` matching “${debounced.trim()}”` : ""}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {results.map((faq) => (
          <article
            key={faq.id}
            className="rounded-[24px] border border-pine-900/10 bg-white/75 p-6 shadow-[0_18px_50px_-36px_rgba(7,35,29,0.35)]"
          >
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
              {faq.group}
            </p>
            <h3 className="mt-3 font-display text-[24px] leading-[1.15] tracking-[-0.02em] text-pine-900">
              {faq.question}
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
              {faq.answer}
            </p>
          </article>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-[24px] border border-dashed border-pine-900/20 bg-white/50 p-8 text-center">
          <p className="font-display text-2xl text-pine-900">No topics match that search.</p>
          <p className="mt-2 text-[14px] text-ink-500">
            Try a broader word like “cleaning”, “children”, or “insurance”, or
            send us your question.
          </p>
        </div>
      ) : null}
    </div>
  );
}
