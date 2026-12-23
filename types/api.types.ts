export interface Customer {
    id: number;
    firstName: string;
    lastName: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
    };
    phoneNumber: string;
    ssn: string;
}

export interface Account {
    id: number;
    customerId: number;
    type: 'CHECKING' | 'SAVINGS';
    balance: number;
}