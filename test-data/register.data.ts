export function createValidCustomer() {
    const password = 'TestPass123!';

    return {
        firstName: 'Alex',
        lastName: 'Morgan',
        address: '100 Test Street',
        city: 'Yokohama',
        state: 'Kanagawa',
        zipCode: '2310000',
        phone: '09012345678',
        ssn: '123456789',
        username: `qa_${crypto.randomUUID().replace(/-/g, '')}`,
        password,
        confirmPassword: password,
    };
}

export function createPasswordMismatchCustomer() {
    return {
        ...createValidCustomer(),
        confirmPassword: 'DifferentPass123!',
    };
}