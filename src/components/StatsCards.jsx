import './StatsCards.css'

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Ventas',
      value: `$${stats.totalVentas.toLocaleString()}`,
      icon: '💰',
      color: '#667eea',
    },
    {
      title: 'Crecimiento',
      value: `+${stats.crecimiento}%`,
      icon: '📈',
      color: '#82ca9d',
    },
    {
      title: 'Usuarios Activos',
      value: stats.usuariosActivos.toLocaleString(),
      icon: '👥',
      color: '#ffc658',
    },
    {
      title: 'Tasa de Conversión',
      value: `${stats.conversion}%`,
      icon: '🎯',
      color: '#ff7300',
    },
  ]

  return (
    <div className="stats-cards">
      {cards.map((card, index) => (
        <div key={index} className="stat-card" style={{ '--card-color': card.color }}>
          <div className="stat-icon">{card.icon}</div>
          <div className="stat-content">
            <h3>{card.title}</h3>
            <p className="stat-value">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards

