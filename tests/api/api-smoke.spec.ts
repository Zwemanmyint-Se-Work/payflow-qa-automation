import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/api-client';
import { apiTestData } from '../../test-data/api.data';
import { Customer } from '../../types/api.types';
import { CustomerSchema } from '../../types/api.schemas';

test.describe('ParaBank Login API', () => {
    test('API001 - Customer can login with valid credentials', async ({ request }) => {

        const api = new ApiClient(request);

        const response = await api.login(
            apiTestData.validLogin.username,
            apiTestData.validLogin.password
        );

        expect(response.status()).toBe(200);

        const customer: Customer = await response.json();
        expect(() => CustomerSchema.parse(customer)).not.toThrow();
        expect(customer.id).toBeTruthy();
        expect(customer.firstName).toBe('John');
        expect(customer.lastName).toBe('Smith');

    });

    // API002 - Customer information validation
    test('API002 - Login returns customer information', async ({ request }) => {

        const api = new ApiClient(request);

        const response = await api.login(
            apiTestData.validLogin.username,
            apiTestData.validLogin.password
        );

        expect(response.status()).toBe(200);

        const customer = await response.json();

        expect(Number.isInteger(customer.id)).toBeTruthy();
        expect(customer.address).toBeDefined();
        expect(customer.address.city).toBeTruthy();
        expect(customer.address.state).toBeTruthy();
        expect(customer.phoneNumber).toBeTruthy();

    });

    // API003 - Invalid login
    test('API003 - Invalid login credentials are rejected', async ({ request }) => {

        const api = new ApiClient(request);

        const response = await api.login(
            apiTestData.invalidLogin.username,
            apiTestData.invalidLogin.password
        );

        expect(response.status()).toBe(400);

        const errorMessage = await response.text();

        expect(errorMessage).toBe(
            'Invalid username and/or password'
        );

    });
});