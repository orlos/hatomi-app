/**
 * Stock Chart Component
 * 
 * Gráfico de tendencia de stock usando Recharts
 */

'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface StockChartProps {
  data: Array<{
    date: string
    totalValue?: number
    totalItems?: number
    stock?: number
    [key: string]: any
  }>
  dataKey: string
  label?: string
  color?: string
  height?: number
  showGrid?: boolean
  className?: string
}

export function StockChart({
  data,
  dataKey,
  label = 'Valor',
  color = '#8B5CF6',
  height = 300,
  showGrid = true,
  className = '',
}: StockChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 ${className}`}
        style={{ height }}
      >
        <div className="text-center text-gray-500">
          <svg
            className="w-12 h-12 mx-auto mb-2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <p>No hay datos disponibles</p>
        </div>
      </div>
    )
  }

  // Formatear fecha para el eje X
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('es', { month: 'short', day: 'numeric' })
  }

  // Formatear valor para tooltip
  const formatValue = (value: number) => {
    if (dataKey.includes('Value') || dataKey.includes('value') || dataKey.includes('total')) {
      return `$${value.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    return value.toLocaleString('es')
  }

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />}
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickFormatter={(value: number) => {
              if (dataKey.includes('Value') || dataKey.includes('value')) {
                return `$${(value / 1000).toFixed(0)}k`
              }
              return value.toString()
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            formatter={(value: any) => [formatValue(value), label]}
            labelFormatter={(label: any) => (typeof label === 'string' ? formatDate(label) : label)}
          />
          <Legend
            wrapperStyle={{ fontSize: '14px' }}
            formatter={() => label}
          />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
