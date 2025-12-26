import { useState, useEffect } from 'react';
import fetchData from './useFetch.tsx';
import type { ApartmentStats } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/api/data';

const useFetchStats = () => {
    const [stats, setStats] = useState<ApartmentStats | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        try {
            const [
                apartCountPerCity,
                cityAvgPrices,
                apartCountPerStatus,
                totalApartments,
                maxSurface,
                minSurface,
                maxPrice,
                minPrice,
                averagePrice,
                averageSurface,
                featuresPerCity,
            ] = await Promise.all([
                fetchData<{ city: string; count: number }[]>({ API_BASE_URL: `${API_BASE_URL}/nbre_apartments_per_city` }),
                fetchData<{ city: string; avgPrice: number }[]>({ API_BASE_URL: `${API_BASE_URL}/avg_price_per_city` }),
                fetchData<{ status: string; count: number }[]>({ API_BASE_URL: `${API_BASE_URL}/nbre_apartments_per_status` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/total_apartments` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/max_surface` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/min_surface` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/max_price` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/min_price` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/average_price` }),
                fetchData<number>({ API_BASE_URL: `${API_BASE_URL}/average_surface` }),
                fetchData<{ city: string; general_feature: string; count: number }[]>({ API_BASE_URL: `${API_BASE_URL}/features_per_city` }),
            ]);

            setStats({
                apartCountPerCity,
                cityAvgPrices,
                apartCountPerStatus,
                totalApartments,
                maxSurface,
                minSurface,
                maxPrice,
                minPrice,
                averagePrice,
                averageSurface,
                featuresPerCity,
            });
            setError(null); // Clear any previous errors
        } catch (err) {
            console.error('Error fetching stats:', err);
            setError('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        // Optionally, refetch data every 5 seconds
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    return { stats, loading, error };
};

export default useFetchStats;
