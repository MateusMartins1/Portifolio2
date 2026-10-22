
import { useState } from "react";
import FilterTrabalhos from "../components/FilterTrabalhos";
import {
  projects,
  type ProjectCategory,
} from "../data/projects";

type FilterCategory = "todos" | ProjectCategory;

const Trabalhos = () => {
  const [category, setCategory] =
    useState<FilterCategory>("todos");

  const filteredProjects =
    category === "todos"
      ? projects
      : projects.filter(
          (project) => project.category === category
        );

  return (
    <section className="flex flex-col gap-6 bg-[#F5F1EA] pt-50">
      <header className="flex flex-col gap-2 bg-[#F5F1EA] pl-5 pb-20">
        <p className="text-xs text-orange-400">
          HISTÓRIAS REAIS, SEM ROTEIRO
        </p>

        <h1 className="text-6xl font-['Fraunces']">
          Um pouco do que vivemos por aí.
        </h1>
      </header>

      <div className="px-5">
        <FilterTrabalhos
          category={category}
          onCategoryChange={(value) =>
            setCategory(value as FilterCategory)
          }
        />
      </div>

      <main className="flex flex-col items-center justify-center gap-8 px-5 pb-16">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="w-full"
            >
              <img
                className={`w-full border-8 object-cover ${
                  index % 2 === 0
                    ? "border-[#CDBEAB]"
                    : "border-[#E1D7C7]"
                }`}
                src={project.image}
                alt={project.title.replaceAll("_", " ")}
                loading="lazy"
              />

              <p className="mt-2 text-sm text-neutral-700">
                {project.title.replaceAll("_", " ")}
              </p>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="py-10 text-neutral-600">
            Nenhum trabalho encontrado.
          </p>
        )}
      </main>
    </section>
  );
};

export default Trabalhos;
