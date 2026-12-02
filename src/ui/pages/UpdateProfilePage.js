import { testStep, expect } from '../../common/helpers/pwHelpers';

export class UpdateProfilePage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.firstName = page.locator('#customer\\.firstName');
        this.lastName = page.locator('#customer\\.lastName');
        this.address = page.locator('#customer\\.address\\.street');
        this.city = page.locator('#customer\\.address\\.city');
        this.state = page.locator('#customer\\.address\\.state');
        this.zipCode = page.locator('#customer\\.address\\.zipCode');
        this.phone = page.locator('#customer\\.phoneNumber');
        this.updateProfileButton = page.getByRole('button', { name : 'Update Profile'});
        this.profileUpdatesMessage = page.locator('h1', { hasText : 'Profile Updated'});
        this.firstNameError = page.locator('#firstName-error');
        this.lastNameError = page.locator('#lastName-error');
        this.addressError = page.locator('#street-error');
        this.cityError = page.locator('#city-error');
        this.stateError = page.locator('#state-error');
        this.zipCodeError = page.locator('#zipCode-error');
    }

    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async fillFirstNameField(newFirstName) {
        await this.step(`Fill 'First Name' field with new first name`, async() => {
            await this.firstName.fill(newFirstName);
        });
    }

    async fillLastNameField(newLastName) {
        await this.step(`Fill 'Last Name' field with new last name`, async() => {
            await this.lastName.fill(newLastName);
        });
    }

    async fillAddressField(newAddress) {
        await this.step(`Fill 'Address' field with new address`, async() => {
            await this.address.fill(newAddress);
        });
    }

    async fillCityField(newCity) {
        await this.step(`Fill 'City' field with new city`, async() => {
            await this.city.fill(newCity);
        });
    }

    async fillStateField(newState) {
        await this.step(`Fill 'State' field with new state`, async() => {
            await this.state.fill(newState);
        });
    }

    async fillZipCodeField(newZipCode) {
        await this.step(`Fill 'Zip Code' field with new zip code`, async() => {
            await this.zipCode.fill(newZipCode);
        });
    }

    async fillPhoneField(newPhone) {
        await this.step(`Fill 'Phone' field with new phone number`, async() => {
            await this.phone.fill(newPhone);
        });
    }

    async clickUpdateProfileButton() {
        await this.step(`Click on the 'Update Profile' button`, async() => {
            await this.updateProfileButton.click();
        });
    }

    async assertProfileUpdatedMessageIsVisible() {
        await this.step(`'Profile Updated' message is visible`, async() => {
            await expect(this.profileUpdatesMessage).toBeVisible();
        });
    }

    async assertPhoneHasValue(expectedValue) {
        await this.step(`Assert that phone has expected value`, async() => {
            await expect(this.phone).toHaveValue(expectedValue);
        });
    }


    async errorMessageIsVisble(errorLocator, errorMessage) {
        await this.step(`Assert that ${errorMessage} is visible`, async() => {
            await expect(errorLocator).toBeVisible();
        });
    }

    async assertFieldIsUpdatedWithNewValue(locator, fieldName, value) {
        await this.step(`Assert that ${fieldName} is updated with new value`, async() => {
            await expect(locator).toHaveValue(value);
        });
    }
}