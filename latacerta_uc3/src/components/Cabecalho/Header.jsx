import './Header.css';

export function Header({ onMapClick, onHomeClick, isMapPage }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={onHomeClick} style={{ cursor: onHomeClick ? 'pointer' : 'default' }}>
          <img src="/images/Logo_do_Site.png" alt="LataCerta" className="logo-icon" />
          <span className="logo-text">LataCerta</span>
        </div>
        
        {!isMapPage && (
          <nav className="nav-menu">
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#como-funciona">Como funciona</a></li>
              <li><a href="#pessoas">Porque Usar</a></li>
              <li><a href="#saiba-mais">Saiba Mais</a></li>
            </ul>
          </nav>
        )}

        <button className="btn-mapa" onClick={isMapPage ? onHomeClick : onMapClick}>
          {isMapPage ? (
            <>
              <span>← Voltar</span>
            </>
          ) : (
            <>
              <img  src="/images/icon_Local.png" alt="Mapa" className="btn-icon" /> Abrir Mapa
            </>
          )}
        </button>
      </div>
    </header>
  );
}
