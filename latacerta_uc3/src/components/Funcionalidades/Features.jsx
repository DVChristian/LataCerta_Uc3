import './Features.css';

export function Features() {
  const features = [
    {
      image: '/images/icon_Local.png',
      title: 'Fácil de encontrar',
      description: 'LataCerta facilita achar os pontos de coleta mais próximos da sua localização'
    },
    {
      image: '/images/Sininho_icon.png',
      title: 'Informações mais detalhadas',
      description: 'Informações completas sobre cada ponto de coleta para facilitar seu deslocamento'
    },
    {
      image: '/images/Estrela.png',
      title: 'Recicla e se destaca',
      description: 'Recicle e se destaque ganhando badges por sua iniciativa na sua comunidade'
    },
    {
      image: '/images/Celular_maps.png',
      title: 'Fácil de usar',
      description: 'Um app a seu alcance, acessível e de rápida utilização para todos'
    }
  ];

  return (
    <section className="features">
      <div className="features-container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <img src={feature.image} alt={feature.title} className="feature-icon" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
