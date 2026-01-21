import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const RevenueChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <defs>
          <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff7300" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#ff7300" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="mes" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
          formatter={(value) => `$${value.toLocaleString()}`}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="ingresos"
          stroke="#82ca9d"
          fillOpacity={1}
          fill="url(#colorIngresos)"
          name="Ingresos"
        />
        <Area
          type="monotone"
          dataKey="gastos"
          stroke="#ff7300"
          fillOpacity={1}
          fill="url(#colorGastos)"
          name="Gastos"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export default RevenueChart

