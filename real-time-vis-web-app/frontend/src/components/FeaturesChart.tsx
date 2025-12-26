import React, { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Filter } from 'lucide-react';

interface FeaturesChartProps {
  data: { city: string; general_feature: string; count: number }[];
}

export function FeaturesChart({ data }: FeaturesChartProps) {
  const [viewMode, setViewMode] = useState<'city' | 'feature'>('city');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [selectedFeature, setSelectedFeature] = useState<string>('');

  const { cities, features } = useMemo(() => {
    const citiesSet = new Set(data.map(d => d.city));
    const featuresSet = new Set(data.map(d => d.general_feature));
    return {
      cities: Array.from(citiesSet).sort(),
      features: Array.from(featuresSet).sort()
    };
  }, [data]);

  // Set defaults when data loads
  useEffect(() => {
    if (cities.length > 0 && !selectedCity) setSelectedCity(cities[0]);
    if (features.length > 0 && !selectedFeature) setSelectedFeature(features[0]);
  }, [cities, features, selectedCity, selectedFeature]);

  const chartData = useMemo(() => {
    if (viewMode === 'city') {
      if (!selectedCity) return [];
      // Show features for the selected city
      return data
        .filter(d => d.city === selectedCity)
        .sort((a, b) => b.count - a.count); // Sort by count descending
    } else {
      if (!selectedFeature) return [];
      // Show cities for the selected feature
      return data
        .filter(d => d.general_feature === selectedFeature)
        .sort((a, b) => b.count - a.count);
    }
  }, [data, viewMode, selectedCity, selectedFeature]);

  const XAxisKey = viewMode === 'city' ? 'general_feature' : 'city';
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Feature Analysis
        </h3>
        
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setViewMode('city')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'city' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              By City
            </button>
            <button
              onClick={() => setViewMode('feature')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'feature' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              By Feature
            </button>
          </div>

          <select
            value={viewMode === 'city' ? selectedCity : selectedFeature}
            onChange={(e) => viewMode === 'city' ? setSelectedCity(e.target.value) : setSelectedFeature(e.target.value)}
            className="block w-48 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border bg-white"
          >
            {viewMode === 'city' 
              ? cities.map(city => <option key={city} value={city}>{city}</option>)
              : features.map(feature => <option key={feature} value={feature}>{feature}</option>)
            }
          </select>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 100 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey={XAxisKey} 
              stroke="#6B7280"
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              tick={{ fontSize: 12 }}
            />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF',
                border: 'none',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              cursor={{ fill: '#F3F4F6' }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
               {
                  chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={viewMode === 'city' ? '#818CF8' : '#34D399'} />
                  ))
                }
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
