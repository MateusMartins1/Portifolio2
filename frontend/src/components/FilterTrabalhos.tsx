import type { ProjectCategory } from "../data/projects";

type FilterCategory = ProjectCategory | "todos";
    
type FilterTrabalhosProps = {
  category: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
};

const categories: { value: FilterCategory; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "casamentos", label: "Casamentos" },
  { value: "retratos", label: "Retratos" },
  { value: "familias", label: "Famílias" },
];

const FilterTrabalhos = ({
  category,
  onCategoryChange,
}: FilterTrabalhosProps) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {categories.map(({ value, label }) => (
        <button 
          key={value}
          type="button"
          aria-pressed={category === value}
          className={category === value ? "font-bold underline hover:text-[#d39544]" : ""}
          onClick={() => onCategoryChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default FilterTrabalhos;