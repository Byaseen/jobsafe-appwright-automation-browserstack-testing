import { test, expect } from "appwright";

const wrongCredentials = {
    email: "test@test.com",
    password: "123123123123"
}

const invalidEmail = "asldkm1@asd";

const validCredentials = {
    email: "wifihaf124@fanchatu.com",
    password: "Itg@521998"
}

test.describe('Forgot Password page', () => {
    test.beforeEach(async ({ device }) => {
        await device.getByText("Forgot Password?").tap();
        await expect(device.getByText("Simply provide us with your Email:")).toBeVisible();
    });

    test('should display error message for invalid email', async ({ device }) => {
        
    });
});