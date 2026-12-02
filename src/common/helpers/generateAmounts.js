import { faker } from "@faker-js/faker";

export function generateValidAmount() {
    const cents = faker.number.int({
        min: 10,
        max: 41500,
    });

    return (cents / 100).toFixed(2);
}

export function generateLoanAmount() {
    const loanAmount = faker.number.int({
        min : 100,
        max : 1000,
    });

    return loanAmount.toFixed(2);
}


