import { faker } from "@faker-js/faker";

export function generatePayeeData() {
    const payee = {
        name : faker.person.fullName(),
        address : faker.location.streetAddress(),
        city : faker.location.city(),
        state : faker.location.state(),
        zipCode : faker.location.zipCode(),
        phone : faker.phone.number(),
        accountId : faker.string.numeric(5),
    };

    return payee;
};