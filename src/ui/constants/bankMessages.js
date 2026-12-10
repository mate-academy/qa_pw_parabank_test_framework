export const INTERNAL_ERROR_MESSAGE =
  'An internal error has occurred and has been logged.';

export const ACCOUNT_OPENED_TITLE = 'Account Opened!';
// A new account gets this deposit from the selected existing account
export const MINIMUM_DEPOSIT = 100;
export const ACCOUNT_TYPES = { checking: 'CHECKING', savings: 'SAVINGS' };

export const NO_TRANSACTIONS_MESSAGE = 'No transactions found.';
export const TRANSACTION_TYPES = {
  all: 'All',
  credit: 'Credit',
  debit: 'Debit',
};

export const TRANSFER_COMPLETE_TITLE = 'Transfer Complete!';

export const BILL_PAYMENT_COMPLETE_TITLE = 'Bill Payment Complete';
export const BILL_PAY_ERRORS = {
  name: 'Payee name is required.',
  street: 'Address is required.',
  city: 'City is required.',
  state: 'State is required.',
  zipCode: 'Zip Code is required.',
  phoneNumber: 'Phone number is required.',
  accountEmpty: 'Account number is required.',
  accountInvalid: 'Please enter a valid number.',
  accountsMismatch: 'The account numbers do not match.',
  amountEmpty: 'The amount cannot be empty.',
  amountInvalid: 'Please enter a valid amount.',
};

export const FIND_TRANSACTIONS_ERRORS = {
  transactionId: 'Invalid transaction ID',
  date: 'Invalid date format',
  amount: 'Invalid amount',
};

export const PROFILE_UPDATED_TITLE = 'Profile Updated';

export const LOAN_STATUS = { approved: 'Approved', denied: 'Denied' };
export const LOAN_APPROVED_MESSAGE =
  'Congratulations, your loan has been approved.';
export const LOAN_DENIED_DOWN_PAYMENT_MESSAGE =
  'You do not have sufficient funds for the given down payment.';
export const LOAN_DENIED_AMOUNT_MESSAGE =
  'We cannot grant a loan in that amount with your available funds.';
