
-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    balance NUMERIC(12, 2) NOT NULL DEFAULT 0
);

-- Insert initial test customers
INSERT INTO customers (first_name, last_name, email, balance)
VALUES
    ('John', 'Smith', 'john.smith@test.com', 1500.00),
    ('Alice', 'Brown', 'alice.brown@test.com', 2500.50),
    ('Emma', 'Taylor', 'emma.taylor@test.com', 0.00),
    ('Michael', 'Johnson', 'michael.johnson@test.com', 3500.00)
ON CONFLICT (email) DO NOTHING;
