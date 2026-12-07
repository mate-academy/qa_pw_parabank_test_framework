import { faker } from '@faker-js/faker';

export function generateNewPayeeData(logger = null) {
  const accountNumber = faker.string.numeric(6);

  const payee = {
    name: faker.company.name(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.string.numeric(5),
    phone: faker.string.numeric(10),
    accountNumber,
    verifyAccountNumber: accountNumber,
    amount: faker.number.int({ min: 1, max: 50 }).toString(),
  };

  if (logger) {
    logger.debug(`Generated new payee data: ${JSON.stringify(payee)}`);
  }

  return payee;
}