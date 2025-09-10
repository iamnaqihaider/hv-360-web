'use client';

interface CircularStatsCardProps {
  value: number;
  label: string;
  color?: string;
}

export default function CircularStatsCard({
  value,
  label,
  color = 'bg-teal-500'
}: CircularStatsCardProps) {
  return (
    <div className="flex flex-col items-center justify-center bg-white rounded-lg shadow-sm border">
      <div className="grid grid-cols-12">
        <div className="col-span-6">
          <div className={`w-20 h-20 ${color} rounded-full flex items-center justify-center mb-1`}>
            <span className="text-2xl font-bold text-white">{value}</span>
          </div>
        </div>
        <div className="col-span-6">
          <p className="text-sm font-medium text-gray-700 text-center">{label}</p></div>
      </div>
    </div>
  );
}