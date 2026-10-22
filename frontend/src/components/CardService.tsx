
import type { Plans } from "../data/Plans";

type CardServiceProps = {
  plan: Plans;
};

const CardService = ({ plan }: CardServiceProps) => {
  return (
    <article className="flex w-full flex-col gap-4 bg-white p-6 md:w-70">
      <h2 className="font-['Fraunces'] text-2xl text-[#1B1B1A]">
        {plan.title}
      </h2>

      <p className="text-sm leading-6 text-[#6B6259]">
        {plan.description}
      </p>

      <p className="text-2xl font-medium">
        {plan.value}
      </p>

      <button type="button"
        className="text-sm text-[#B5532F] underline underline-offset-4 hover:text-[#1B1B1A]">
      Conhecer serviço ↗</button>
    </article>
  );
};

export default CardService;
