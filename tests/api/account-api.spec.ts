
import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/api-client';
import { apiTestData } from '../../test-data/api.data';
import { Account } from '../../types/api.types';
import { AccountListSchema } from '../../types/api.schemas';
import { validateAccounts } from '../../api/account-validator';

test.describe('ParaBank Account API', () => {

    test('API004 - Customer can retrieve accounts', async ({ request }) => {
        const api = new ApiClient(request);

        const response = await api.getCustomerAccounts(
            apiTestData.validCustomer.id
        );

        expect(response.status()).toBe(200);

        const accounts: Account[] = await response.json();
        console.log(
            'Account types returned by API:',
            [...new Set(accounts.map(account => account.type))]
        );
        expect(() => AccountListSchema.parse(accounts)).not.toThrow();
        expect(Array.isArray(accounts)).toBe(true);
        expect(accounts.length).toBeGreaterThan(0);

        validateAccounts(
            accounts,
            apiTestData.validCustomer.id
        );
    });

    // API005 - Invalid customer ID
    test('API005 - Invalid customer ID is rejected', async ({ request }) => {

        const api = new ApiClient(request);

        const response = await api.getCustomerAccounts(
            apiTestData.invalidCustomer.id
        );

        expect(response.status()).toBe(400);

        const errorMessage = await response.text();

        expect(errorMessage).toBe(
            'Could not find customer #999999999'
        );


    });

});
