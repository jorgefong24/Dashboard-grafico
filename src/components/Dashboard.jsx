import { useState } from 'react'
import Header from './Header'
import StatsCards from './StatsCards'
import SalesChart from './charts/SalesChart'
import CategoryChart from './charts/CategoryChart'
import RevenueChart from './charts/RevenueChart'
import ActivityChart from './charts/ActivityChart'
import './Dashboard.css'

const Dashboard = ({ data, onRefresh }) => {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1)
    onRefresh()
  }

  return (
    <div className="dashboard">
      <Header onRefresh={handleRefresh} />
      
      <div className="dashboard-content">
        <StatsCards stats={data.estadisticas} />
        
        <div className="charts-grid">
          <div className="chart-card">
            <h3>Ventas Mensuales</h3>
            <SalesChart data={data.ventas} />
          </div>
          
          <div className="chart-card">
            <h3>Ventas por Categoría</h3>
            <CategoryChart data={data.categorias} />
          </div>
          
          <div className="chart-card">
            <h3>Ingresos vs Gastos</h3>
            <RevenueChart data={data.ingresosGastos} />
          </div>
          
          <div className="chart-card">
            <h3>Actividad de Usuarios</h3>
            <ActivityChart data={data.actividadUsuarios} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

