import React from 'react'

const ComoFunciona = () => {
  return (
    <div className="w-full h-130 flex flex-col bg-[#D9CFC0] gap-20 pl-40">
        <div className="flex flex-col gap-4  pt-20">
            <p className="text-sm text-[#B5532F] font-['Inter']">LEVE, DO PRIMEIRO OI À ENTREGA</p>
            <h1 className="text-5xl font-bold font-['Fraunces']">Sem pressa, Com presença</h1>
        </div>
        <div className="flex flex-row justify-between flex-nowrap  p-20 text-[#1B1B1A] font-['Inter']">
            <div className="flex flex-col gap-1">
                <p className='text-lg text-[#B5532F]'>01</p>
                <p className='text-xl font-bold'>Conversa</p>
                <p className='text-sm text-[#1B1B1A]'>Me conte o que você imagina.</p>
            </div>
            <div className="flex flex-col gap-1">
                <p className='text-lg text-[#B5532F]'>02</p>
                <p className='text-xl font-bold'>Proposta</p>
                <p className='text-sm text-[#1B1B1A]'>Um plano pensado para vocês.</p>
            </div>
            <div className="flex flex-col gap-1">
                <p className='text-lg text-[#B5532F]'>03</p>
                <p className='text-xl font-bold'>Dia de Fotos</p>
                <p className='text-sm text-[#1B1B1A]'>A gente vive, eu resgistro.</p>
            </div>
            <div className="flex flex-col gap-1">
                <p className='text-lg text-[#B5532F]'>04</p>
                <p className='text-xl font-bold'>Entrega em 30 Dias</p>
                <p className='text-sm text-[#1B1B1A]'>Memórias prontas para voltar.</p>
            </div>
        </div>
    </div>
  )
}

export default ComoFunciona