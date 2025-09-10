'use client';

import { useEffect, useState } from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { dashboardAPI } from '@/services/api';

const defaultData = [
  { name: 'Q1', value: 400, secondary: 240 },
  { name: 'Q2', value: 300, secondary: 139 },
  { name: 'Q3', value: 200, secondary: 980 },
  { name: 'Q4', value: 278, secondary: 390 },
];

export default function ProductOrderAnalysisChart() {
  const [data, setData] = useState(defaultData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const chartData = await dashboardAPI.getProductOrderAnalysisData();
      setData(chartData);
    } catch (error) {
      console.error('Error fetching product order analysis data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Order Analysis</h3>
      <div className="h-80">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#14b8a6" name="Orders" />
              <Bar dataKey="secondary" fill="#0d9488" name="Revenue" />
            </RechartsBarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}