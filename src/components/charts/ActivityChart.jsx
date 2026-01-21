import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const ActivityChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="dia" stroke="#666" />
        <YAxis yAxisId="left" stroke="#666" />
        <YAxis yAxisId="right" orientation="right" stroke="#666" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Bar
          yAxisId="left"
          dataKey="usuarios"
          fill="#8884d8"
          radius={[8, 8, 0, 0]}
          name="Usuarios"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="sesiones"
          stroke="#ff7300"
          strokeWidth={3}
          name="Sesiones"
          dot={{ fill: '#ff7300', r: 5 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}

export default ActivityChart

