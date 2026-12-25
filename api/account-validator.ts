
import { Account } from '../types/api.types';

export function validateAccounts(
    accounts: Account[],
    expectedCustomerId: number
): void {
    const accountIds = accounts.map(account => account.id);

    // Account IDs must be unique
    if (new Set(accountIds).size !== accountIds.length) {
        throw new Error('Duplicate account IDs found');
    }

    for (const account of accounts) {
        if (account.customerId !== expectedCustomerId) {
            throw new Error('Account belongs to an unexpected customer');
        }

        if (!['CHECKING', 'SAVINGS', 'LOAN'].includes(account.type)) {
            throw new Error('Invalid account type');
        }

        if (!Number.isFinite(account.balance)) {
            throw new Error('Invalid account balance');
        }
    }
}
