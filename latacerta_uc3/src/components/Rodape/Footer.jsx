import './Footer.css';

export function Footer() {
  return (
    <footer className="footer" id="midia">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <img src="/images/Logo_do_Site.png" alt="LataCerta" className="logo-icon" />
            <span>LataCerta</span>
          </div>
          <p>Conectando você aos pontos corretos para reciclar e transformar.</p>
        </div>

        <div className="footer-section">
          <h4>Navegação</h4>
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#como-funciona">Como funciona</a></li>
            <li><a href="#saiba-mais">Saiba Mais</a></li>
            <li><a href="#midia">Mídia</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Institucional</h4>
          <ul>
            <li><a href="#sobre">Sobre a LataCerta</a></li>
            <li><a href="#termos">Termos de Uso</a></li>
            <li><a href="#privacidade">Política de Privacidade</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contato</h4>
          <ul>
            <li><a href="mailto:contato@latacerta.com.br">contato@latacerta.com.br</a></li>
            <li><a href="tel:+551140000000">+55 (11) 4000-0000</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 LataCerta. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
