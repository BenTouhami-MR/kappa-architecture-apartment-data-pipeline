import React from 'react';
import { Building2, BarChart as BarChartIcon, CircleDollarSign, Ruler } from 'lucide-react';
import { StatCard } from './StatCard';
import { BarChart } from './BarChart';
import { PieChart } from './PieChart';
import { FeaturesChart } from './FeaturesChart';
import useFetchStats from '../Hooks/useFetchStats';

export function Dashboard() {
    const { stats, loading, error } = useFetchStats();
    const pieChartColors = ['#818CF8', '#F87171', '#34D399'];

    const formatPrice = (price: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

    const formatSurface = (surface: number) => `${surface}m²`;

    if (loading) {
        return <div className="text-center text-gray-500 py-8">Loading stats...</div>;
    }

    if (error || !stats) {
        return <div className="text-center text-red-500 py-8">{error || 'Failed to load stats.'}</div>;
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                    title="Total Apartments"
                    value={stats.totalApartments}
                    icon={Building2}
                    color="bg-gradient-to-br from-blue-500 to-blue-600"
                />
                <StatCard
                    title="Surface Range"
                    value={`${formatSurface(stats.minSurface)} - ${formatSurface(stats.maxSurface)}`}
                    icon={Ruler}
                    color="bg-gradient-to-br from-purple-500 to-purple-600"
                />
                <StatCard
                    title="Price Range"
                    value={`${formatPrice(stats.minPrice)} - ${formatPrice(stats.maxPrice)}`}
                    icon={CircleDollarSign}
                    color="bg-gradient-to-br from-green-500 to-green-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <BarChart
                        data={stats.apartCountPerCity}
                        dataKey="count"
                        title="Apartments by City"
                        color="#818CF8"
                    />
                </div>
                <div>
                    <PieChart
                        data={stats.apartCountPerStatus.map(item => ({
                            name: item.status,
                            value: item.count
                        }))}
                        title="Apartment State Distribution"
                        colors={pieChartColors}
                    />
                </div>
            </div>

            <div>
                <BarChart
                    data={stats.cityAvgPrices.map((item) => ({
                        name: item.city,
                        avgPrice: item.avgPrice,
                    }))}
                    dataKey="avgPrice"
                    title="Average Price by City"
                    color="#34D399"
                    unit="currency"
                />
            </div>

            <div>
                <FeaturesChart data={stats.featuresPerCity} />
            </div>
        </div>
    );
}
