import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const SalesChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="mes" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="ventas"
          stroke="#667eea"
          strokeWidth={3}
          name="Ventas"
          dot={{ fill: '#667eea', r: 5 }}
        />
        <Line
          type="monotone"
          dataKey="meta"
          stroke="#82ca9d"
          strokeWidth={2}
          strokeDasharray="5 5"
          name="Meta"
          dot={{ fill: '#82ca9d', r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default SalesChart

