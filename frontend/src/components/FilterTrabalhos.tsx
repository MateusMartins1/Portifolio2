
import type { ProjectCategory } from "../data/projects";

type FilterCategory = "todos" | ProjectCategory;

type FilterTrabalhosProps = {
  category: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
};

const categories: {
  label: string;
  value: FilterCategory;
}[] = [
  { label: "Todos", value: "todos" },
  { label: "Retratos", value: "retratos" },
  { label: "Famílias", value: "familias" },
  { label: "Casamentos", value: "casamentos" },
];

export default function FilterTrabalhos({
  category,
  onCategoryChange,
}: FilterTrabalhosProps) {
  return (
    <nav
      aria-label="Filtrar trabalhos"
      className="flex flex-wrap items-center gap-6"
    >
      {categories.map((item) => {
        const isActive = category === item.value;

        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(item.value)}
            className={`whitespace-nowrap text-xs transition-colors duration-200 ${
              isActive
                ? "text-[#B5532F]"
                : "text-[#6B6259] hover:text-[#1B1B1A]"
            }`}
          >
            {item.label}
            {item.value === "todos" && (
              <span className="ml-1">
                ({String(8 - 2).padStart(2, "0")})
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
