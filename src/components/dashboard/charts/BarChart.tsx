'use client';

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Q1', value: 400, secondary: 240 },
  { name: 'Q2', value: 300, secondary: 139 },
  { name: 'Q3', value: 200, secondary: 980 },
  { name: 'Q4', value: 278, secondary: 390 },
];

interface BarChartProps {
  title?: string;
  data?: any[];
  dataKey?: string;
  secondaryDataKey?: string;
  color?: string;
  secondaryColor?: string;
}

export default function BarChart({ 
  title = "Bar Chart", 
  data: chartData = data,
  dataKey = "value",
  secondaryDataKey = "secondary",
  color = "#8884d8",
  secondaryColor = "#82ca9d"
}: BarChartProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={dataKey} fill={color} />
            {secondaryDataKey && (
              <Bar dataKey={secondaryDataKey} fill={secondaryColor} />
            )}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

