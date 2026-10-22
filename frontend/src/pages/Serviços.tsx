
import CardService from "../components/CardService";
import { plans } from "../data/Plans";

const Serviços = () => {
  return (
    <section className="bg-[#F5F1EA] px-6 py-20 md:px-20">
      <p className="mb-4 text-sm text-[#B5532F]">
        ENCONTROS QUE MERECEM SER LEMBRADOS
      </p>

      <h1 className="mb-12 font-['Fraunces'] text-4xl text-[#1B1B1A] md:text-6xl">
        Vamos guardar esse capítulo?
      </h1>

      <div className="flex pt-14 flex-row gap-50 justify-center md:grid-cols-3">
        {plans.map((plan) => (
          <CardService key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
};

export default Serviços;
