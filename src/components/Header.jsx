import './Header.css'

const Header = ({ onRefresh }) => {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div>
          <h1>Dashboard de Gráficos</h1>
          <p>Análisis de datos en tiempo real</p>
        </div>
        <button className="refresh-button" onClick={onRefresh}>
          🔄 Actualizar
        </button>
      </div>
    </header>
  )
}

export default Header

