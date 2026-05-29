import './Hero.css';

export function Hero({ onMapClick }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <h1>Encontre as lixeiras certas pra você.</h1>
        <p>LataCerta conecta você aos pontos corretos para reciclar e transformar a vida da sua comunidade.</p>
        
        <div className="hero-buttons">
          <button className="btn-primary" onClick={onMapClick}>Ver mapa das lixeiras</button>
          <button className="btn-secondary">Baixe o app</button>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/Latadelixo.png" alt="Lata de Lixo" className="trash-can-image" />
        <div className="leaves">
          <img src="/images/Folhinas_verdes.png" alt="Folhas" className="leaf leaf-1" />
          <img src="/images/Folhinas_verdes.png" alt="Folhas" className="leaf leaf-2" />
          <img src="/images/Folhinas_verdes.png" alt="Folhas" className="leaf leaf-3" />
        </div>
      </div>
    </section>
  );
}
