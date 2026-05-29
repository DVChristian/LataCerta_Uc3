import './Transform.css';

export function Transform() {
  const stats = [
    { number: '+3.200', label: 'Coletas LataCerta' },
    { number: '+12 mil', label: 'Usuários ativos' },
    { number: '+480 ton', label: 'de metais reciclados' }
  ];

  return (
    <section className="transform" id="reciclar">
      <div className="transform-container">
        <h2>Reciclar é transformação</h2>
        <p>Cada vez que você usa a LataCerta, você está transformando o futuro de forma sustentável.</p>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
