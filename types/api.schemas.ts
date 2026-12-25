import { z } from 'zod';

export const CustomerSchema = z.object({
    id: z.number(),
    firstName: z.string(),
    lastName: z.string(),

    address: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        zipCode: z.string(),
    }),

    phoneNumber: z.string(),
    ssn: z.string(),
});

export const AccountSchema = z.object({
    id: z.number(),
    customerId: z.number(),
    type: z.enum(['CHECKING', 'SAVINGS', 'LOAN']),
    balance: z.number(),
});

export const AccountListSchema = z.array(AccountSchema);