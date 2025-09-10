'use client';

import { useEffect, useState } from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { dashboardAPI } from '@/services/api';

const defaultData = [
  { name: 'Desktop', value: 400, color: '#14b8a6' },
  { name: 'Mobile', value: 300, color: '#0d9488' },
  { name: 'Tablet', value: 300, color: '#5eead4' },
  { name: 'Other', value: 200, color: '#99f6e4' },
];

const COLORS = ['#14b8a6', '#0d9488', '#5eead4', '#99f6e4'];

export default function ProductsOrderedChart() {
  const [data, setData] = useState(defaultData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const chartData = await dashboardAPI.getProductsOrderedData();
      setData(chartData);
    } catch (error) {
      console.error('Error fetching products ordered data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Products Ordered Distribution</h3>
      <div className="h-80">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </RechartsPieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}