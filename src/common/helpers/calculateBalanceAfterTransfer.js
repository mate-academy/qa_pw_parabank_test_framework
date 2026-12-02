import { BASIC_BALANCE, MINIMUM_AMOUNT } from "../../ui/constants/amounts";

export function calculateBalanceAfterTransfer (amount) {
    const basicBalanceNum = +(BASIC_BALANCE.replace('$', ''));
    const minimumAmountNumber = +(MINIMUM_AMOUNT.replace('$', ''));

    const balanceAfterTransfer = (basicBalanceNum - amount - minimumAmountNumber).toFixed(2);

    return balanceAfterTransfer;
}

export function calculateMaxAvailableAmountForTransf() {
    const basicBalanceNum = +(BASIC_BALANCE.replace('$', ''));
    const minimumAmountNumber = +(MINIMUM_AMOUNT.replace('$', ''));

    const maxAvailableForTransf = (basicBalanceNum - minimumAmountNumber).toFixed(2);

    return maxAvailableForTransf;
}

export function formatBalance(expectedBalance) {
    const formattedBalance = new Intl.NumberFormat('en-US', {
        style : 'currency',
        currency : 'USD',
        useGrouping: false,
    }).format(expectedBalance);

    return formattedBalance;
}

export function balanceAfterDownPayment(downAmount) {
    const basicBalanceNum = +(BASIC_BALANCE.replace('$', ''));
    const downAmountNum = +(downAmount);

    return (basicBalanceNum - downAmountNum).toFixed(2);
} 

export function balanceAfterBillPayment(amount) {
    const basicBalanceNum = +(BASIC_BALANCE.replace('$', ''));
    
    return (basicBalanceNum - amount).toFixed(2);
}