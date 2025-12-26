import React, { useState, useEffect } from 'react';
import { Building2, CircleDollarSign, Ruler, TrendingUp, Home, BarChart3, PieChart as PieChartIcon, Sparkles, ChevronDown } from 'lucide-react';
import { StatCard } from './StatCard';
import { BarChart } from './BarChart';
import { PieChart } from './PieChart';
import { FeaturesChart } from './FeaturesChart';
import { Logo } from './Logo';
import useFetchStats from '../Hooks/useFetchStats';

export function SinglePageDashboard() {
    const { stats, loading, error } = useFetchStats();
    const [activeSection, setActiveSection] = useState('hero');
    const pieChartColors = ['#818CF8', '#F87171', '#34D399'];

    const formatPrice = (price: number) =>
        new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(price);

    const formatSurface = (surface: number) => `${surface}m²`;

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'overview', 'distribution', 'pricing', 'features'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">Loading analytics...</p>
                </div>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50">
                <div className="text-center text-red-600 bg-white p-8 rounded-2xl shadow-xl">
                    <p className="text-xl font-semibold">{error || 'Failed to load stats.'}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Floating Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Logo />
                        <div className="hidden md:flex items-center gap-1">
                            {[
                                { id: 'hero', label: 'Home', icon: Home },
                                { id: 'overview', label: 'Overview', icon: TrendingUp },
                                { id: 'distribution', label: 'Distribution', icon: BarChart3 },
                                { id: 'pricing', label: 'Pricing', icon: CircleDollarSign },
                                { id: 'features', label: 'Features', icon: Sparkles }
                            ].map(({ id, label, icon: Icon }) => (
                                <button
                                    key={id}
                                    onClick={() => scrollToSection(id)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                                        activeSection === id
                                            ? 'bg-indigo-600 text-white shadow-md'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span className="text-sm font-medium">{label}</span>
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="font-medium">Live</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                    <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
                </div>
                
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
                        <Sparkles className="w-4 h-4" />
                        Real-Time Analytics Platform
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-up">
                        Apartment Market
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                            Intelligence
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                        Comprehensive insights into apartment market trends, pricing analytics, and distribution patterns across Morocco
                    </p>
                    <button
                        onClick={() => scrollToSection('overview')}
                        className="group inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 animate-fade-in-up animation-delay-400"
                    >
                        Explore Data
                        <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </button>
                </div>
            </section>

            {/* Overview Section */}
            <section id="overview" className="py-20 relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Market Overview
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Key metrics and statistics at a glance
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="transform hover:scale-105 transition-transform duration-200">
                            <StatCard
                                title="Total Apartments"
                                value={stats.totalApartments}
                                icon={Building2}
                                color="bg-gradient-to-br from-blue-500 to-blue-600"
                            />
                        </div>
                        <div className="transform hover:scale-105 transition-transform duration-200">
                            <StatCard
                                title="Surface Range"
                                value={`${formatSurface(stats.minSurface)} - ${formatSurface(stats.maxSurface)}`}
                                icon={Ruler}
                                color="bg-gradient-to-br from-purple-500 to-purple-600"
                            />
                        </div>
                        <div className="transform hover:scale-105 transition-transform duration-200">
                            <StatCard
                                title="Price Range"
                                value={`${formatPrice(stats.minPrice)} - ${formatPrice(stats.maxPrice)}`}
                                icon={CircleDollarSign}
                                color="bg-gradient-to-br from-green-500 to-green-600"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Distribution Section */}
            <section id="distribution" className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Distribution Analysis
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Explore how apartments are distributed across cities and by status
                        </p>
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
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Pricing Intelligence
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Average pricing trends across different cities
                        </p>
                    </div>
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
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Feature Analysis
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Interactive exploration of apartment features by city
                        </p>
                    </div>
                    <FeaturesChart data={stats.featuresPerCity} />
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-gray-900 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Logo />
                    <p className="mt-4 text-gray-400">
                        Real-time apartment analytics powered by advanced data pipeline
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                        © 2025 Apartment Analytics. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
