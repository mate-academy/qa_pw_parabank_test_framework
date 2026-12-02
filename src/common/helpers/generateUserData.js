import { faker } from '@faker-js/faker';
import { randomBytes } from 'node:crypto';

export function generateUserData() {
    const user = {
        firstName : faker.person.firstName(),
        lastName : faker.person.lastName(),
        address : faker.location.streetAddress(),
        city : faker.location.city(),
        state : faker.location.state(),
        zipCode : faker.location.zipCode(),
        phone : faker.phone.number(),
        ssn : `${faker.string.numeric(3)}-${faker.string.numeric(2)}-${faker.string.numeric(4)}`,
        username : `user_${randomBytes(4).toString('hex')}`,
        password : faker.internet.password(),
    }

    return user;
}

export function generateUsername() {
    const username = faker.internet.username();

    return username;
}

export function generateNewFirstName() {
    const newFirstName = faker.person.firstName();

    return newFirstName;
}

export function generateNewLastName() {
    const newLastName = faker.person.lastName();

    return newLastName;
}

export function generateNewAddress() {
    const newAddress = faker.location.streetAddress();

    return newAddress;
}

export function generateNewCity() {
    const newCity = faker.location.city();

    return newCity;
}

export function generateNewState() {
    const newState = faker.location.state();

    return newState;
}

export function generateNewZipCode() {
    const newZipCode = faker.location.zipCode();

    return newZipCode;
}

export function generateNewPhone() {
    const newPhone = faker.phone.number();

    return newPhone;
}