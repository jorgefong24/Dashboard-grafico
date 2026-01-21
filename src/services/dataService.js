// Servicio para obtener datos reales o simulados
// Puedes cambiar esto para conectar con una API real

// Simulación de datos reales con variaciones realistas
const generateSalesData = () => {
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const baseValue = 10000
  const data = []
  
  for (let i = 0; i < 12; i++) {
    // Variación realista con tendencia creciente
    const trend = i * 500
    const randomVariation = (Math.random() - 0.5) * 2000
    const seasonalFactor = Math.sin((i / 12) * Math.PI * 2) * 1000
    
    data.push({
      mes: months[i],
      ventas: Math.round(baseValue + trend + randomVariation + seasonalFactor),
      meta: Math.round(baseValue + trend * 1.1),
    })
  }
  
  return data
}

const generateCategoryData = () => {
  return [
    { name: 'Electrónica', value: 35000, color: '#8884d8' },
    { name: 'Ropa', value: 28000, color: '#82ca9d' },
    { name: 'Hogar', value: 22000, color: '#ffc658' },
    { name: 'Deportes', value: 18000, color: '#ff7300' },
    { name: 'Libros', value: 12000, color: '#0088fe' },
  ]
}

const generateRevenueData = () => {
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']
  return months.map((mes, i) => ({
    mes,
    ingresos: Math.round(50000 + Math.random() * 30000 + i * 2000),
    gastos: Math.round(30000 + Math.random() * 15000 + i * 1000),
  }))
}

const generateUserActivity = () => {
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
  return days.map((dia) => ({
    dia,
    usuarios: Math.round(500 + Math.random() * 300),
    sesiones: Math.round(800 + Math.random() * 400),
  }))
}

// Función principal para obtener todos los datos
export const fetchData = async () => {
  // Simula un delay de red
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  return {
    ventas: generateSalesData(),
    categorias: generateCategoryData(),
    ingresosGastos: generateRevenueData(),
    actividadUsuarios: generateUserActivity(),
    estadisticas: {
      totalVentas: 145000,
      crecimiento: 12.5,
      usuariosActivos: 12500,
      conversion: 3.8,
    },
  }
}

// Función para obtener datos de una API real (ejemplo)
export const fetchDataFromAPI = async (apiUrl) => {
  try {
    const response = await fetch(apiUrl)
    if (!response.ok) {
      throw new Error('Error al obtener datos de la API')
    }
    return await response.json()
  } catch (error) {
    console.error('Error:', error)
    throw error
  }

}

