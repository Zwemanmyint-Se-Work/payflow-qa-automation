import { test, expect } from '@playwright/test';
import { validateAccounts } from '../../api/account-validator';
import { Account } from '../../types/api.types';

const validAccounts: Account[] = [
    {
        id: 12345,
        customerId: 12212,
        type: 'CHECKING',
        balance: 1500,
    },
    {
        id: 12346,
        customerId: 12212,
        type: 'SAVINGS',
        balance: 2500,
    },
];

test.describe('Account Validator', () => {
    test('TC001 - Accepts valid accounts', () => {
        expect(() =>
            validateAccounts(validAccounts, 12212)
        ).not.toThrow();
    });

    test('TC002 - Rejects duplicate account IDs', () => {
        const accounts = [
            validAccounts[0],
            validAccounts[0],
        ];

        expect(() =>
            validateAccounts(accounts, 12212)
        ).toThrow('Duplicate account IDs found');
    });

    test('TC003 - Rejects unexpected customer ID', () => {
        const accounts = [
            { ...validAccounts[0], customerId: 99999 },
        ];

        expect(() =>
            validateAccounts(accounts, 12212)
        ).toThrow('Account belongs to an unexpected customer');
    });

    test('TC004 - Rejects invalid account balance', () => {
        const accounts = [
            { ...validAccounts[0], balance: NaN },
        ];

        expect(() =>
            validateAccounts(accounts, 12212)
        ).toThrow('Invalid account balance');
    });

    test('TC005 - Rejects invalid account type', () => {
        const accounts = [
            {
                ...validAccounts[0],
                type: 'CREDIT' as Account['type'],
            },
        ];

        expect(() =>
            validateAccounts(accounts, 12212)
        ).toThrow('Invalid account type');
    });
});