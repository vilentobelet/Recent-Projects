import { Star } from "lucide-react";

export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}) {
  return (
    <nav aria-label="Project categories" className="flex gap-1.5 overflow-x-auto pb-1 lg:justify-between">
      {categories.map((category) => {
        const active = selected.toLocaleLowerCase() === category.toLocaleLowerCase();
        const featured = category.toLocaleLowerCase() === "featured";
        return (
          <button
            key={category}
            type="button"
            aria-label={featured ? "Featured projects" : undefined}
            title={featured ? "Featured projects" : undefined}
            aria-pressed={active}
            onClick={() => onSelect(category)}
            className={`inline-flex shrink-0 items-center justify-center rounded-full border py-2 text-[0.8125rem] font-semibold leading-4 transition ${featured ? "w-[2.125rem] px-0" : "px-2.5 sm:px-3"} ${
              active
                ? "border-orange-500 bg-orange-500 text-zinc-950"
                : "border-white/[0.09] bg-white/[0.025] text-zinc-500 hover:border-orange-500/30 hover:bg-orange-500/[0.06] hover:text-zinc-200"
            }`}
          >
            {featured ? <Star className="size-3.5" fill={active ? "currentColor" : "none"} aria-hidden="true" /> : category}
          </button>
        );
      })}
    </nav>
  );
}
