export interface DrugInfo {
    brand_name: string;
    generic_name: string;
    manufacturer_name: string;
    pharm_class: string[];
    purpose: string[];
    warnings: string[];
}

export class DrugInfoService {
    private baseUrl = 'https://api.fda.gov/drug/label.json';

    async searchDrug(query: string): Promise<DrugInfo[]> {
        try {
            // Search by brand_name or generic_name
            const search = `openfda.brand_name:"${query}"+OR+openfda.generic_name:"${query}"`;
            const url = `${this.baseUrl}?search=${search}&limit=5`;

            const response = await fetch(url);
            if (!response.ok) {
                if (response.status === 404) return [];
                throw new Error('Failed to fetch drug info');
            }

            const data = await response.json();

            return data.results.map((result: any) => ({
                brand_name: result.openfda?.brand_name?.[0] || 'Unknown',
                generic_name: result.openfda?.generic_name?.[0] || 'Unknown',
                manufacturer_name: result.openfda?.manufacturer_name?.[0] || 'Unknown',
                pharm_class: result.openfda?.pharm_class_epc || [],
                purpose: result.purpose || [],
                warnings: result.warnings || [],
            }));
        } catch (error) {
            console.error('DrugInfo Service Error:', error);
            return [];
        }
    }
}

export const drugInfoService = new DrugInfoService();
