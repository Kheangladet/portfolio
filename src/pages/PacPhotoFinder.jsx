import { useState } from "react";

const DEMO_RECORDS = [
  { name: "Alex Example", id: "DEMO-001", team: "Sample Unit A" },
  { name: "Jordan Sample", id: "DEMO-002", team: "Sample Unit B" },
  { name: "Riley Demo", id: "DEMO-003", team: "Sample Unit C" },
];

const PacPhotoFinder = () => {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState(null);
  const normalizedQuery = submittedQuery?.trim().toLowerCase() || "";
  const results = normalizedQuery
    ? DEMO_RECORDS.filter(
        (record) =>
          record.name.toLowerCase().includes(normalizedQuery) ||
          record.id.toLowerCase().includes(normalizedQuery),
      )
    : [];

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedQuery(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    setSubmittedQuery(null);
  };

  return (
    <section
      id="pac-demo"
      aria-labelledby="pac-demo-title"
      className="border-y border-cyan-500/10 bg-slate-950/70 px-6 py-24 scroll-mt-24 md:scroll-mt-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="section-kicker">Interactive project demo</p>
          <h2 id="pac-demo-title" className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            PAC Photo Finder
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Search sample records by name or ID. This frontend-only demo uses
            invented data and generic placeholder illustrations.
          </p>
        </div>

        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/15 bg-zinc-900/60 p-5 shadow-[0_0_36px_rgba(34,211,238,0.07)] sm:p-8">
          <p className="mb-6 rounded-xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-sm leading-relaxed text-amber-100/80">
            Demo only: names, IDs, units, and images below are fictional
            placeholders. No real cadets, officers, photos, or external records
            are used.
          </p>

          <form className="flex flex-col gap-3 sm:flex-row" role="search" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="pac-photo-query">
              Search fake records by name or demo ID
            </label>
            <input
              id="pac-photo-query"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Alex Example or DEMO-002"
              autoComplete="off"
              required
              className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
            <button
              type="submit"
              className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-300 focus-visible:outline-cyan-200"
            >
              Search
            </button>
            {submittedQuery !== null && (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Clear
              </button>
            )}
          </form>

          <div className="mt-7" aria-live="polite" aria-atomic="true">
            {submittedQuery === null ? (
              <p className="py-5 text-center text-sm text-zinc-500">
                Search to see fictional sample records.
              </p>
            ) : submittedQuery === "" ? (
              <p className="py-5 text-center text-sm text-zinc-500">
                Enter a fake name or demo ID to search.
              </p>
            ) : results.length === 0 ? (
              <p className="rounded-xl border border-zinc-800 bg-black/30 px-4 py-6 text-center text-sm text-zinc-300">
                No demo records match “{submittedQuery}”. Try a sample name or ID.
              </p>
            ) : (
              <>
                <p className="mb-4 text-xs text-zinc-500">
                  {results.length} fictional {results.length === 1 ? "record" : "records"} found
                </p>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((record) => (
                    <li
                      key={record.id}
                      className="overflow-hidden rounded-2xl border border-zinc-800 bg-black/40"
                    >
                      <img
                        src="/pac-demo-placeholder.svg"
                        alt={`Generic placeholder illustration for fictional record ${record.name}`}
                        width="640"
                        height="420"
                        loading="lazy"
                        className="aspect-[16/10] w-full border-b border-zinc-800 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-bold text-white">{record.name}</h3>
                        <p className="mt-2 text-sm text-cyan-200">{record.id}</p>
                        <p className="mt-1 text-xs text-zinc-500">{record.team}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PacPhotoFinder;
