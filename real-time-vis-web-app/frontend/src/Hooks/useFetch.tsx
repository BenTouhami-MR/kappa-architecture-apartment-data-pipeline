// fetchApartmentStats.ts
type FetchApartmentStatsParams = {
    API_BASE_URL: string;
};

export default async function fetchData({
                                              API_BASE_URL,
                                          }: FetchApartmentStatsParams): Promise<any> {
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching apartment stats:', error);
        throw error;
    }
}
