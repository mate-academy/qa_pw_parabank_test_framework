import { faker } from '@faker-js/faker';

export function generateNewUserData(logger = null) {

  const user = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    street: faker.location.street(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phoneNumber: faker.string.numeric(10),
    ssn: faker.string.numeric(9),
    username: `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    password: faker.internet.password(),
    
  };

  if (logger) {
    logger.debug(`Generated new user data: ${JSON.stringify(user)}`);
  }
  return user;
}