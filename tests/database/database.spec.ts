
import { test, expect } from '@playwright/test';
import { DatabaseClient } from '../../api/database-client';

let db: DatabaseClient;

test.beforeAll(async () => {
    db = new DatabaseClient();
});

test.afterAll(async () => {
    await db.close();
});

test.describe('PostgreSQL Database Tests', () => {

    test('DB001 - Database connection is successful', async () => {
        const result = await db.query('SELECT 1 AS connection');

        expect(result.rows[0].connection).toBe(1);
    });

    test('DB002 - Verify John Smith customer record', async () => {
        const result = await db.query(
            'SELECT * FROM customers WHERE email = $1',
            ['john.smith@test.com']
        );

        expect(result.rows).toHaveLength(1);
        expect(result.rows[0].first_name).toBe('John');
        expect(result.rows[0].last_name).toBe('Smith');
    });

    test('DB003 - Verify default customer balance', async () => {
        const result = await db.query(
            'SELECT balance FROM customers WHERE email = $1',
            ['emma.taylor@test.com']
        );

        expect(result.rows).toHaveLength(1);
        expect(Number(result.rows[0].balance)).toBe(0);
    });

    test('DB004 - Verify customer record count', async () => {
        const result = await db.query(
            'SELECT COUNT(*) AS total FROM customers'
        );

        expect(Number(result.rows[0].total)).toBe(4);
    });



    test('DB005 - Database rejects duplicate customer email', async () => {
        try {
            await db.query(
                `INSERT INTO customers
       (first_name, last_name, email, balance)
       VALUES ($1, $2, $3, $4)`,
                ['Duplicate', 'Customer', 'john.smith@test.com', 500]
            );

            throw new Error('Expected duplicate email insertion to fail');
        } catch (error) {
            expect(error).toMatchObject({
                code: '23505',
            });
        }

        const result = await db.query(
            'SELECT COUNT(*) AS total FROM customers WHERE email = $1',
            ['john.smith@test.com']
        );

        expect(Number(result.rows[0].total)).toBe(1);
    });


    test('DB006 - Database rejects NULL customer first name', async () => {
        try {
            await db.query(
                `INSERT INTO customers
       (first_name, last_name, email, balance)
       VALUES ($1, $2, $3, $4)`,
                [null, 'Customer', 'null_firstname@test.com', 500]
            );

            throw new Error('Expected NULL first name insertion to fail');
        } catch (error) {
            expect(error).toMatchObject({
                code: '23502',
            });
        }

        const result = await db.query(
            'SELECT COUNT(*) AS total FROM customers WHERE email = $1',
            ['null_firstname@test.com']
        );

        expect(Number(result.rows[0].total)).toBe(0);
    });



    test('DB007 - Customer balance can be updated', async () => {
        await db.transaction(async (client) => {
            const email = 'john.smith@test.com';

            const updateResult = await client.query(
                `UPDATE customers
       SET balance = $1
       WHERE email = $2`,
                [2000.00, email]
            );

            expect(updateResult.rowCount).toBe(1);

            const result = await client.query(
                'SELECT balance FROM customers WHERE email = $1',
                [email]
            );

            expect(Number(result.rows[0].balance)).toBe(2000);
        });

        // Verify rollback restored the original balance.
        const result = await db.query(
            'SELECT balance FROM customers WHERE email = $1',
            ['john.smith@test.com']
        );

        expect(Number(result.rows[0].balance)).toBe(1500);
    });



    test('DB008 - Updating one customer does not affect another', async () => {
        const result = await db.query(
            `SELECT email, balance
     FROM customers
     WHERE email IN ($1, $2)
     ORDER BY email`,
            ['john.smith@test.com', 'alice.brown@test.com']
        );

        expect(result.rows).toHaveLength(2);

        const john = result.rows.find(
            customer => customer.email === 'john.smith@test.com'
        );

        const alice = result.rows.find(
            customer => customer.email === 'alice.brown@test.com'
        );

        expect(Number(john?.balance)).toBe(1500);
        expect(Number(alice?.balance)).toBe(2500.5);
    });



    test('DB009 - Delete customer without affecting other records', async () => {
        await db.transaction(async (client) => {
            const email = 'delete_test@test.com';

            await client.query(
                `INSERT INTO customers
       (first_name, last_name, email, balance)
       VALUES ($1, $2, $3, $4)`,
                ['Delete', 'Test', email, 100]
            );

            const deleteResult = await client.query(
                'DELETE FROM customers WHERE email = $1',
                [email]
            );

            expect(deleteResult.rowCount).toBe(1);

            const deletedCustomer = await client.query(
                'SELECT * FROM customers WHERE email = $1',
                [email]
            );

            expect(deletedCustomer.rows).toHaveLength(0);

            const john = await client.query(
                'SELECT * FROM customers WHERE email = $1',
                ['john.smith@test.com']
            );

            expect(john.rows).toHaveLength(1);
        });
    });





    test('DB010 - Customer email must be unique', async () => {
        await db.transaction(async (client) => {
            const email = 'unique_test@test.com';

            await client.query('SAVEPOINT before_duplicate');

            await client.query(
                `INSERT INTO customers
       (first_name, last_name, email, balance)
       VALUES ($1, $2, $3, $4)`,
                ['First', 'Customer', email, 100]
            );

            // Set a savepoint before attempting the duplicate.
            await client.query('SAVEPOINT duplicate_attempt');

            let duplicateError: unknown;

            try {
                await client.query(
                    `INSERT INTO customers
         (first_name, last_name, email, balance)
         VALUES ($1, $2, $3, $4)`,
                    ['Second', 'Customer', email, 200]
                );
            } catch (error) {
                duplicateError = error;

                await client.query(
                    'ROLLBACK TO SAVEPOINT duplicate_attempt'
                );
            }

            expect(duplicateError).toMatchObject({
                code: '23505',
            });

            const result = await client.query(
                'SELECT * FROM customers WHERE email = $1',
                [email]
            );

            expect(result.rows).toHaveLength(1);
            expect(result.rows[0].first_name).toBe('First');
        });
    });




});
