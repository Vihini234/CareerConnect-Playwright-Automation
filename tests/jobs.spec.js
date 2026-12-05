import { test, expect } from "@playwright/test";
import DashboardPage from "../pages/DashboardPage.js";
import JobsPage from "../pages/JobsPage.js";

// Logged in via the shared student storageState (tests/auth.setup.js)
test("jobs page displays search and filter controls after login", async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const jobsPage = new JobsPage(page);

  // Step 1: Open the dashboard as a logged-in student
  await dashboardPage.goto();
  await dashboardPage.verifyDashboard();

  // Step 2: Open Jobs page
  await jobsPage.open();

  // Step 3: Verify Jobs page and controls
  await jobsPage.verifyJobsPage();

  await expect(jobsPage.searchInput).toBeVisible();
  await expect(jobsPage.categoryFilter).toBeVisible();
});
