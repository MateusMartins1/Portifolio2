
import img1 from "../assets/01_casamento.jpg";
import img2 from "../assets/02_retrato.jpg";
import img3 from "../assets/03_familia.jpg";
import img4 from "../assets/04_casamento.jpg";
import img5 from "../assets/05_retrato.jpg";
import img6 from "../assets/06_familia.jpg";

export type ProjectCategory = "retratos" | "familias" | "casamentos";

export type Project = {
  id: number;
  title: string;
  category: ProjectCategory;
  image: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "01_casamento",
    category: "casamentos",
    image: img1,
  },
  {
    id: 2,
    title: "02_retrato",
    category: "retratos",
    image: img2,
  },
  {
    id: 3,
    title: "03_familia",
    category: "familias",
    image: img3,
  },
  {
    id: 4,
    title: "04_casamento",
    category: "casamentos",
    image: img4,
  },
  {
    id: 5,
    title: "05_retrato",
    category: "retratos",
    image: img5,
  },
  {
    id: 6,
    title: "06_familia",
    category: "familias",
    image: img6,
  },
];
