import { test as base} from 'playwright/test';
import { MainPage } from '../../src/ui/pages/MainPage';
import { RegisterPage } from '../../src/ui/pages/RegisterPage';
import { UserHomePage } from '../../src/ui/pages/UserHomePage';
import { ForgotLoginInfoPage } from '../../src/ui/pages/ForgotLoginInfoPage';
import { AccountOverviewPage } from '../../src/ui/pages/AccountOverviewPage';
import { OpenNewAccountPage } from '../../src/ui/pages/OpenNewAccountPage';
import { UpdateProfilePage } from '../../src/ui/pages/UpdateProfilePage';
import { BillPayPage } from '../../src/ui/pages/BillPayPage';
import { RequestLoanPage } from '../../src/ui/pages/RequestLoanPage';
import { TransferFundsPage } from '../../src/ui/pages/TranserFundsPage';
import { FindTransactionsPage } from '../../src/ui/pages/FindTransactionsPage';

export const test = base.extend<{
    mainPage : MainPage,
    registerPage : RegisterPage,
    userHomePage : UserHomePage,
    forgotLoginInfoPage : ForgotLoginInfoPage,
    accountOverviewPage : AccountOverviewPage,
    openNewAccountPage : OpenNewAccountPage,
    updateProfilePage : UpdateProfilePage,
    billPayPage : BillPayPage,
    requestLoanPage : RequestLoanPage,
    transferFundsPage : TransferFundsPage,
    findTransactionsPage : FindTransactionsPage,
}>({
    mainPage : async({ page }, use) => {
        const mainPage = new MainPage(page);

        await use(mainPage);
    },

    registerPage : async ({ page }, use) => {
        const registerPage = new RegisterPage(page);

        await use(registerPage);
    },

    userHomePage : async ({ page }, use) => {
        const userHomePage = new UserHomePage(page);

        await use(userHomePage);
    },

    forgotLoginInfoPage : async ({page}, use) => {
        const forgotLoginInfoPage = new ForgotLoginInfoPage(page);

        await use(forgotLoginInfoPage);
    },

    accountOverviewPage : async ({ page }, use) => {
        const accountOverview = new AccountOverviewPage(page);

        await use(accountOverview);
    },

    openNewAccountPage : async ({ page }, use) => {
        const openNewAccountPage = new OpenNewAccountPage(page);

        await use(openNewAccountPage);
    },

    updateProfilePage : async({ page }, use) => {
        const updateProfilePage = new UpdateProfilePage(page);

        await use(updateProfilePage);
    },

    billPayPage : async({ page }, use) => {
        const billPayPage = new BillPayPage(page);

        await use(billPayPage);
    },

    requestLoanPage : async({ page }, use) => {
        const requestLoanPage = new RequestLoanPage(page);

        await use(requestLoanPage);
    },

    transferFundsPage : async({ page }, use) => {
        const transferFundsPage = new TransferFundsPage(page);

        await use(transferFundsPage);
    },

    findTransactionsPage : async({ page }, use) => {
        const findTransactionsPage = new FindTransactionsPage(page);

        await use(findTransactionsPage);
    }
})

