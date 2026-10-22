import React from 'react'

const Contato = () => {
  return (
    <>
        <div>
            <p>VAMOS CONVERSAR?</p>
            <h1>
                Sua história merece ser <br/>
                guardada com carinho.
            </h1>    
        </div>
        <div>
            <div>
                <div>
                    <p>Seu nome</p>
                    <input type="text" />
                </div>
                <div>
                    <p>Seu e-mail</p>
                    <input type="text" />
                </div>
                <div>
                    <p>O que vamos fotografar?</p>
                    <input type="text" />
                </div>
                <div>
                    <p>Me conte um pouquinho</p>
                    <input type="text" />
                </div>
                <button><p>Enviar pedido ↗</p></button>
            </div>
            <div>
                <p>Prefere um papo direto?</p>
                <p>Me chama no WhatsApp. Vou adorar saber o que você está planejando.</p>
                <button type="button"><p>Conversar pelo WhatsApp</p></button>
                <p>Instagram<a href=""> @helenaduarte.foto ↗</a></p>
            </div>
        </div>
    </>
  )
}

export default Contato