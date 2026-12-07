import { faker } from '@faker-js/faker';

export function generateNewUserData(logger = null) {

  const user = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phone: faker.phone.number(),
    ssn: `${faker.string.numeric(3)}-${faker.string.numeric(2)}-`
    + `${faker.string.numeric(4)}`,
    username: faker.internet.username() + faker.string.alphanumeric(5),
    password: faker.internet.password(),
  };

  if (logger) {
    logger.debug(`Generated new user data: ${JSON.stringify(user)}`);
  }
  return user;
}
