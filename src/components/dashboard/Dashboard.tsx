'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import CircularStatsCard from './charts/CircularStatsCard';
import BenefitsVerificationChart from './charts/BenefitsVerificationChart';
import ProductOrderAnalysisChart from './charts/ProductOrderAnalysisChart';
import ProductsOrderedChart from './charts/ProductsOrderedChart';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuToggle={toggleSidebar} />

      <div className="p-6">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Date:</span>
              <select className="border border-gray-300 rounded-md px-3 py-1 text-sm">
                <option>All Time</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Last year</option>
              </select>
            </div>
            <button className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700 transition-colors">
              Filter by
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel - Circular Stats Cards */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            <CircularStatsCard value={96} label="Open Invoices" color="bg-teal-500" />
            <CircularStatsCard value={35} label="Benefit Verifications" color="bg-teal-500" />
            <CircularStatsCard value={28} label="Denial Support" color="bg-teal-500" />
            <CircularStatsCard value={96} label="Orders Shipped" color="bg-teal-500" />
          </div>

          {/* Main Content Area */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <BenefitsVerificationChart />

              <ProductsOrderedChart />
            </div>
          </div>
        </div>
        <ProductOrderAnalysisChart />
      </div>
    </div>
  );
}

