import './WhyUse.css';

export function WhyUse() {
  const reasons = [
    {
      image: '/images/Money.png',
      title: 'Mais renda',
      description: 'Encontre pontos perto de você para fazer ganhar dinheiro e ajudar na coleta'
    },
    {
      image: '/images/Segurança.png',
      title: 'Segurança',
      description: 'Informações de locais seguros trabalhando com a segurança de forma organizada'
    },
    {
      image: '/images/Estrela.png',
      title: 'Reconhecimento',
      description: 'Ganhe prêmios ao seu desempenho contínuo na plataforma LataCerta'
    }
  ];

  return (
    <section className="why-use" id="pessoas">
      <div className="why-container">
        <h2>Por que usar o <span className="brand">LataCerta</span>?</h2>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <img src={reason.image} alt={reason.title} className="reason-icon" />
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
