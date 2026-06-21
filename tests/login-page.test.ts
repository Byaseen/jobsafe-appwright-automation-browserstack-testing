import { test, expect, ScrollDirection } from "appwright";

const wrongCredentials = {
    email: "test@test.com",
    password: "123123123123"
}

const validCredentials = {
    email: "wifihaf124@fanchatu.com",
    password: "Itg@521998"
}

test.describe('Login page', () => {
    test("Test login with valid credentials", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").fill(validCredentials.email);
        await device.getByXpath("//XCUIElementTypeSecureTextField[@value='Choose a password']").fill(validCredentials.password);
        await device.getByXpath("//XCUIElementTypeButton[@name='Login']").tap();
        await expect(device.getByText("Welcome to Jobsafe")).toBeVisible();
    });

    test("Email and Password fields are required and show error messages", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").tap();
        await device.getByXpath("//XCUIElementTypeSecureTextField[@value='Choose a password']").tap();
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").tap();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Email is Required!']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Password is Required!']")).toBeVisible();
    });

    test("Test login with wrong credentials", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").fill(wrongCredentials.email);
        await device.getByXpath("//XCUIElementTypeSecureTextField[@value='Choose a password']").fill(wrongCredentials.password);
        await device.getByXpath("//XCUIElementTypeButton[@name='Login']").tap();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='E2. Incorrect username or password.']")).toBeVisible();
    });

    test("Forget Password link is working", async ({ device }) => {
        await device.getByText("Forgot Password?").tap();
        await expect(device.getByText("Simply provide us with your Email:")).toBeVisible();
    });

    test("Need help modal button is working", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeOther[@name='banner']/XCUIElementTypeButton").tap();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Need help? - Contact us']")).toBeVisible();    
    });

    test("No Account? Sign Up link is working", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeButton[@name='No Account? Create an account']").tap();
        const button = device.getByXpath("//XCUIElementTypeButton[@name='Register & start your FREE trial']");
        while (!(await button.isVisible({ timeout: 1000 }).catch(() => false))) {
            await device.scroll();
        }
        await expect(device.getByXpath("//XCUIElementTypeButton[@name='Register & start your FREE trial']")).toBeVisible();
    });

});