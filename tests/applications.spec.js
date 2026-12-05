import { test, expect } from "@playwright/test";
import DashboardPage from "../pages/DashboardPage.js";
import ApplicationsPage from "../pages/ApplicationsPage.js";

// Logged in via the shared student storageState (tests/auth.setup.js)
test("student can open application tracker", async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const applicationsPage = new ApplicationsPage(page);

  // Step 1: Open the dashboard as a logged-in student
  await dashboardPage.goto();
  await dashboardPage.verifyDashboard();

  // Step 2: Verify navigation link
  await expect(applicationsPage.applicationsLink).toBeVisible();

  // Step 3: Open application tracker
  await applicationsPage.open();

  // Step 4: Verify application tracker
  await applicationsPage.verifyApplicationsPage();
  await expect(applicationsPage.applicationsHeading).toBeVisible();
});
