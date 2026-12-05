import { test } from "@playwright/test";
import DashboardPage from "../pages/DashboardPage.js";
import ProfilePage from "../pages/ProfilePage.js";

// Logged in via the shared student storageState (tests/auth.setup.js)
test("profile page exposes student profile form", async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const profilePage = new ProfilePage(page);

  // Step 1: Open the dashboard as a logged-in student
  await dashboardPage.goto();
  await dashboardPage.verifyDashboard();

  // Step 2: Open and verify profile page
  await profilePage.open();
  await profilePage.verifyProfilePage();
});
