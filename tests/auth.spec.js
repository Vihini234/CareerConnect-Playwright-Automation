import { test, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage.js";
import RegistrationPage from "../pages/RegistrationPage.js";

// These tests need a logged-out user
test.use({ storageState: { cookies: [], origins: [] } });

test("student can open registration screen", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const registrationPage = new RegistrationPage(page);

  await loginPage.goto();
  await loginPage.openRegistration();

  await expect(registrationPage.registrationHeading).toBeVisible();
});

test("login form validates required fields", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.loginButton.click();

  // Still on the login page and not logged in
  await expect(page).toHaveURL(/\/$/);
  await expect(loginPage.loginHeading).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem("cc_token"))
  ).toBeNull();

  // Browser validation blocked submission because email is empty
  const emailValueMissing = await loginPage.emailInput.evaluate(
    element => element.validity.valueMissing
  );

  expect(emailValueMissing).toBe(true);
});

// Negative Test 01: Invalid email
test("user cannot login with an invalid email", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login("invalid-user@example.com", "WrongPassword123!");

  await expect(loginPage.errorMessage).toHaveText(
    "Email or password is incorrect."
  );
  await expect(loginPage.loginHeading).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});

// Negative Test 02: Incorrect password
test("user cannot login with an incorrect password", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(process.env.TEST_EMAIL, "WrongPassword123!");

  await expect(loginPage.errorMessage).toHaveText(
    "Email or password is incorrect."
  );
  await expect(loginPage.loginHeading).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});
