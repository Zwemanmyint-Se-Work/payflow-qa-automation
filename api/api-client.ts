import { APIRequestContext } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export class ApiClient {
    private readonly request: APIRequestContext;

    private readonly baseURL =
        process.env.API_BASE_URL ??
        'https://parabank.parasoft.com/parabank/services/bank';

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async login(username: string, password: string) {
        return this.request.get(
            `${this.baseURL}/login/${encodeURIComponent(username)}/${encodeURIComponent(password)}`,
            {
                headers: {
                    Accept: 'application/json',
                },
            }
        );
    }

    async getCustomerAccounts(customerId: number) {
        return this.request.get(
            `${this.baseURL}/customers/${customerId}/accounts`,
            {
                headers: {
                    Accept: 'application/json',
                },
            }
        );
    }
}