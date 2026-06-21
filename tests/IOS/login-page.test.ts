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

test.describe('Login page', () => {
    test("Test login with valid credentials", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").fill(validCredentials.email);
        await device.getByXpath("//XCUIElementTypeSecureTextField[@value='Choose a password']").fill(validCredentials.password);
        await device.getByXpath("//XCUIElementTypeButton[@name='Login']").tap();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='OPEN · HIGH-SEVERITY']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeButton[@name='This week']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='DAYS SINCE LAST REPORT']")).toBeVisible();
        await expect(device.getByXpath("///XCUIElementTypeStaticText[@name='DAYS SINCE LAST REPORT']")).toBeVisible();
    });

    test("Email and Password fields are required and show error messages with email validation error msg", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").tap();
        await device.getByXpath("//XCUIElementTypeSecureTextField[@value='Choose a password']").tap();
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").tap();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Email is required!']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Password is required!']")).toBeVisible();
    });

    test("Email field shows error message with invalid email", async ({ device }) => {
        await device.getByXpath("//XCUIElementTypeTextField[@value='Email']").fill(invalidEmail);
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Email is invalid!']")).toBeVisible();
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
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Surname']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Email address']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Confirm email address']")).toBeVisible();
        await expect(device.getByXpath("//XCUIElementTypeStaticText[@name='Confirm password']")).toBeVisible();
    });
});