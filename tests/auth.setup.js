import { test as setup } from "@playwright/test";
import LoginPage from "../pages/LoginPage.js";
import DashboardPage from "../pages/DashboardPage.js";

// CareerConnect keeps the JWT in localStorage (cc_token / cc_user),
// so Playwright's storageState can capture and reuse the session.
export const STUDENT_AUTH_FILE = "playwright/.auth/student.json";

setup("authenticate as student", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.TEST_EMAIL,
    process.env.TEST_PASSWORD
  );

  await dashboardPage.verifyDashboard();

  await page.context().storageState({ path: STUDENT_AUTH_FILE });
});
