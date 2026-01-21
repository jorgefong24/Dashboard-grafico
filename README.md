# Dashboard de Gráficos

Un dashboard moderno y responsivo para visualizar datos con múltiples tipos de gráficos.

## Características

- 📊 Múltiples tipos de gráficos (línea, barra, área, combinado)
- 📱 Diseño responsivo
- 🎨 Interfaz moderna y atractiva
- 🔄 Actualización de datos en tiempo real
- 📈 Tarjetas de estadísticas
- 💾 Datos simulados realistas (fácilmente reemplazables por datos reales)

## Tecnologías

- React 18
- Vite
- Recharts (para gráficos)
- CSS3 (diseño moderno)

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en `http://localhost:5173`

## Estructura del Proyecto

```
src/
├── components/
│   ├── charts/          # Componentes de gráficos
│   ├── Dashboard.jsx    # Componente principal
│   ├── Header.jsx       # Encabezado
│   └── StatsCards.jsx   # Tarjetas de estadísticas
├── services/
│   └── dataService.js   # Servicio de datos
├── App.jsx              # Componente raíz
└── main.jsx             # Punto de entrada
```

## Conectar con Datos Reales

Para conectar con una API real, edita `src/services/dataService.js`:

```javascript
import axios from 'axios'

export const fetchData = async () => {
  const response = await axios.get('TU_API_URL')
  return response.data
}
```

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## Licencia

MIT

