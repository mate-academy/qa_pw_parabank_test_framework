import { faker } from '@faker-js/faker';

/**
 * @param {import('../logger/Logger').Logger | null} [logger]
 */
export function generateNewUserData(logger = null) {
  const user = {
    firstName: faker.person.firstName().replaceAll(`'`, ''),
    lastName: faker.person.lastName().replaceAll(`'`, ''),
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode('#####'),
    phoneNumber: faker.string.numeric(10),
    // SSN and username must be unique to find exactly one customer
    ssn: faker.string.numeric(9),
    username: `qa${faker.string.alphanumeric(10).toLowerCase()}`,
    password: faker.internet.password({ length: 10, memorable: true }),
  };

  if (logger) {
    logger.debug(`Generated new user data: ${JSON.stringify(user)}`);
  }

  return user;
}
