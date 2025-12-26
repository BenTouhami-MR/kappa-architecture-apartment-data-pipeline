import React from 'react';
import { Building2, ChartBar, Database, RefreshCcw } from 'lucide-react';

export function HomePage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Real-Time Apartment Analytics Dashboard
            </h1>
            
            <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 text-center mb-12">
                    Welcome to our advanced real-time analytics platform for apartment data monitoring and analysis.
                    This dashboard provides comprehensive insights into apartment market trends, pricing, and distribution.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <FeatureCard
                        icon={<RefreshCcw className="w-8 h-8 text-blue-500" />}
                        title="Real-Time Updates"
                        description="Data is automatically refreshed every 5 seconds, ensuring you always have the latest market insights at your fingertips."
                    />
                    <FeatureCard
                        icon={<ChartBar className="w-8 h-8 text-green-500" />}
                        title="Visual Analytics"
                        description="Interactive charts and graphs provide clear visualization of market trends, pricing patterns, and property distribution."
                    />
                    <FeatureCard
                        icon={<Building2 className="w-8 h-8 text-purple-500" />}
                        title="Property Insights"
                        description="Track apartment conditions, city-wise distribution, and analyze property characteristics across different locations."
                    />
                    <FeatureCard
                        icon={<Database className="w-8 h-8 text-red-500" />}
                        title="Data Pipeline Integration"
                        description="Seamlessly integrated with our robust data pipeline ensuring reliable and consistent data flow."
                    />
                </div>

                <div className="bg-gray-50 rounded-xl p-8 mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Key Features</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-600">
                        <li>City-wise apartment distribution analysis</li>
                        <li>Average price trends across different cities</li>
                        <li>Property condition distribution</li>
                        <li>Surface area and price range analysis</li>
                        <li>Total property count and market statistics</li>
                    </ul>
                </div>

                <div className="text-center">
                    <button 
                        onClick={() => window.location.href = '/dashboard'}
                        className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors duration-300"
                    >
                        View Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-4">
                {icon}
                <h3 className="text-xl font-semibold text-gray-900 ml-3">{title}</h3>
            </div>
            <p className="text-gray-600">{description}</p>
        </div>
    );
}
