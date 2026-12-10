import { faker } from '@faker-js/faker';

/**
 * @param {import('../logger/Logger').Logger | null} [logger]
 */
export function generatePayeeData(logger = null, amount = 10) {
  const accountNumber = faker.string.numeric(5);

  const payee = {
    name: faker.company.name(),
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode('#####'),
    phoneNumber: faker.string.numeric(10),
    accountNumber,
    verifyAccount: accountNumber,
    amount: String(amount),
  };

  if (logger) {
    logger.debug(`Generated new payee data: ${JSON.stringify(payee)}`);
  }

  return payee;
}
