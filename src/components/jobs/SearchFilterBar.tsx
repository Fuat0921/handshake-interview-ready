import { Search, MapPin, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '../../utils/formatters';

export interface JobFilters {
  query: string;
  location: string;
  workMode: 'All' | 'On-site' | 'Hybrid' | 'Remote';
  skillFilter: string;
  onlySaved: boolean;
  onlyWithPractice: boolean;
}

interface SearchFilterBarProps {
  filters: JobFilters;
  onChange: (next: JobFilters) => void;
  totalResults: number;
  allSkills: string[];
}

export function SearchFilterBar({
  filters,
  onChange,
  totalResults,
  allSkills,
}: SearchFilterBarProps) {
  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.location.trim() !== '' ||
    filters.workMode !== 'All' ||
    filters.skillFilter !== 'All' ||
    filters.onlySaved;

  const clearAll = () =>
    onChange({
      query: '',
      location: '',
      workMode: 'All',
      skillFilter: 'All',
      onlySaved: false,
      onlyWithPractice: false,
    });

  return (
    <div className="border-b border-hs-border bg-white px-4 py-3 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          {/* Primary keyword search */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-hs-muted" />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => onChange({ ...filters, query: e.target.value })}
              placeholder="Search jobs, employers, or skills (e.g., Google, Python, Embedded)"
              className="h-10 w-full rounded-md border border-hs-border-strong bg-white pl-9 pr-3 text-sm text-hs-ink placeholder:text-hs-muted focus:border-hs-ink"
              aria-label="Search internships"
            />
          </div>

          {/* Location search */}
          <div className="relative lg:w-60">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-hs-muted" />
            <input
              type="text"
              value={filters.location}
              onChange={(e) => onChange({ ...filters, location: e.target.value })}
              placeholder="City, state, or remote"
              className="h-10 w-full rounded-md border border-hs-border-strong bg-white pl-9 pr-3 text-sm text-hs-ink placeholder:text-hs-muted focus:border-hs-ink"
              aria-label="Filter by location"
            />
          </div>

          {/* Quick filter dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filters.workMode}
              onChange={(e) =>
                onChange({
                  ...filters,
                  workMode: e.target.value as JobFilters['workMode'],
                })
              }
              className="h-10 rounded-md border border-hs-border-strong bg-white px-3 text-xs font-medium text-hs-ink"
              aria-label="Work mode filter"
            >
              <option value="All">All work modes</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
            </select>

            <select
              value={filters.skillFilter}
              onChange={(e) =>
                onChange({ ...filters, skillFilter: e.target.value })
              }
              className="h-10 max-w-[165px] rounded-md border border-hs-border-strong bg-white px-3 text-xs font-medium text-hs-ink"
              aria-label="Skill filter"
            >
              <option value="All">All skills</option>
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                onChange({ ...filters, onlySaved: !filters.onlySaved })
              }
              className={cn(
                'h-10 rounded-md border px-3 text-xs font-medium transition',
                filters.onlySaved
                  ? 'border-hs-ink bg-hs-ink text-white'
                  : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
              )}
              aria-pressed={filters.onlySaved}
            >
              Saved only
            </button>
          </div>
        </div>

        {/* Result summary row */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-hs-slate">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-hs-muted" />
            <span>
              <strong className="font-semibold text-hs-ink">{totalResults}</strong>{' '}
              {totalResults === 1 ? 'internship' : 'internships'} found · All include{' '}
              <span className="font-semibold text-hs-ink">Interview Ready</span> practice sets
            </span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 font-medium text-hs-blue hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
