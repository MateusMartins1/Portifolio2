import type { ProjectCategory } from "./projects";

export type Plans = {
  id: number;
  title: string;
  category: ProjectCategory;
  value: string;
  description: string;
};

export const plans: Plans[] = [
  {
    id: 1,
    title: "Plano Retratos",
    category: "retratos",
    value: "R$ 200,00",
    description: "Para se enxergar com carinho, do seu jeito."
    },
    {
        id: 2,
        title: "Plano Famílias",
        category: "familias",
        value: "R$ 300,00",
        description: "Afeto em movimento, sem precisar posar."
    },
    {
        id: 3,
        title: "Plano Casamentos",
        category: "casamentos",
        value: "R$ 500,00",
        description: "O dia inteiro, com verdade e delicadeza."
    }
];