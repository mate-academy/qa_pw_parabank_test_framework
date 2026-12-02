export async function getMainAccountId(accountOverviewPage) {
    const accountId = await accountOverviewPage.mainAccountId.innerText();

    return accountId;
}

export async function openNewAccountForChecking(openNewAccountPage, accountId, userHomePage) {
    await userHomePage.clickOpenNewAccount();
    await openNewAccountPage.selectCheckingOption();
    await openNewAccountPage.selectAcountId(accountId);
    await openNewAccountPage.clickOpenNewAccountButton();
    await openNewAccountPage.assertAccountIsOpenedMessageIsVisible();

};

export async function getNewAccountId(openNewAccountPage) {
    const newAccountId = await openNewAccountPage.openedAccountId.innerText();
        return newAccountId;
};
