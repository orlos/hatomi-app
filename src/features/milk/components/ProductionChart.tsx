/**
 * Production Chart Component
 * 
 * Gráfica de línea para mostrar tendencia de producción
 */

'use client'

import { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { formatDate } from '../utils'
import type { ProductionTrend } from '../types'

interface ProductionChartProps {
  data: ProductionTrend[]
  height?: number
  showAnimals?: boolean
  className?: string
}

export function ProductionChart({
  data,
  height = 300,
  showAnimals = false,
  className,
}: ProductionChartProps) {
  const chartData = useMemo(() => {
    return data.map((item) => ({
      date: formatDate(item.date, 'MMM d'),
      fullDate: formatDate(item.date, 'PPP'),
      liters: parseFloat(item.totalLiters.toFixed(1)),
      animals: item.animalsCount,
      average: parseFloat(item.averagePerAnimal.toFixed(1)),
    }))
  }, [data])

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}L`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            labelStyle={{ fontWeight: 600, marginBottom: '4px' }}
            formatter={(value: number, name: string) => {
              if (name === 'liters') return [`${value}L`, 'Litros totales']
              if (name === 'average') return [`${value}L`, 'Promedio/animal']
              if (name === 'animals') return [value, 'Animales']
              return [value, name]
            }}
          />
          {showAnimals && <Legend />}
          <Line
            type="monotone"
            dataKey="liters"
            stroke="#4f46e5"
            strokeWidth={3}
            dot={{ r: 4, fill: '#4f46e5' }}
            activeDot={{ r: 6 }}
            name="Litros totales"
          />
          {showAnimals && (
            <Line
              type="monotone"
              dataKey="average"
              stroke="#10b981"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Promedio/animal"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
