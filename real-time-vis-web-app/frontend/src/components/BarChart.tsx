import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: { name: string; [key: string]: string | number }[];
  dataKey: string;
  title: string;
  color: string;
  unit?: 'currency' | 'number';
}

export function BarChart({ data, dataKey, title, color, unit = 'number' }: BarChartProps) {
  // Transform data to ensure 'name' property exists
  const transformedData = data.map(item => ({
    ...item,
    name: item.name || item.city // Use city if name doesn't exist
  }));

  // Format value based on unit
  const formatValue = (value: number) => {
    if (unit === 'currency') {
      return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    }
    return value.toString();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">{title}</h3>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart 
            data={transformedData} 
            margin={{ top: 20, right: 30, left: 60, bottom: 100 }} // Increased left margin for price labels
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              stroke="#6B7280"
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              stroke="#6B7280"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => formatValue(value)}
              width={100} // Increased width for price labels
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF',
                border: 'none',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value: number) => {
                if (unit === 'currency') {
                  return [formatValue(value), 'Average Price'];
                }
                return [value, 'Count'];
              }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}