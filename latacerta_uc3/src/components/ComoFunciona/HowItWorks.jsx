import './HowItWorks.css';

export function HowItWorks() {
  return (
    <section className="how-it-works" id="como-funciona">
      <div className="how-container">
        <h2>Veja como é fácil usar o LataCerta</h2>
        
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Baixe o app e se registre</h3>
            <p>Acesse e veja o nosso app de lixeiras perto de você</p>
          </div>
          
          <div className="step">
            <div className="step-number">2</div>
            <h3>Localize as lixeiras</h3>
            <p>Você consegue ver as lixeiras por volta de você no mapa</p>
          </div>
          
          <div className="step">
            <div className="step-number">3</div>
            <h3>Recicle e ganhe pontos</h3>
            <p>Recicle e ganhe pontos cada vez que usa as lixeiras na rede LataCerta</p>
          </div>
        </div>

        <div className="app-mockup">
          <img src="/images/Celular_maps.png" alt="App LataCerta no celular" className="phone-mockup" />
        </div>
      </div>
    </section>
  );
}
