import { test, expect } from "@playwright/test";
import DashboardPage from "../pages/DashboardPage.js";
import SavedJobsPage from "../pages/SavedJobsPage.js";

// Logged in via the shared student storageState (tests/auth.setup.js)
test("student can open saved opportunities", async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const savedJobsPage = new SavedJobsPage(page);

  // Step 1: Verify the student is logged in
  await dashboardPage.goto();
  await dashboardPage.verifyDashboard();

  // Step 2: Open Saved Jobs page
  const savedJobsResponse = await savedJobsPage.open();

  expect(savedJobsResponse.status()).toBe(200);

  const savedJobs = await savedJobsResponse.json();

  // Step 3: Verify heading
  await savedJobsPage.verifySavedJobsPage();
  await expect(savedJobsPage.savedJobsHeading).toBeVisible();

  // Step 4: Verify the page shows the saved list or the empty state
  if (savedJobs.length === 0) {
    await expect(savedJobsPage.emptyState).toBeVisible();
    await expect(savedJobsPage.jobCards).toHaveCount(0);
  } else {
    await expect(savedJobsPage.jobCards).toHaveCount(savedJobs.length);

    // Titles are not unique, so compare the number of cards per title
    const firstTitle = savedJobs[0].title;

    await expect(savedJobsPage.jobCard(firstTitle)).toHaveCount(
      savedJobs.filter(job => job.title === firstTitle).length
    );
    await expect(savedJobsPage.emptyState).toBeHidden();
  }
});
