import { test, expect } from "@playwright/test";
import { API_URL } from "../utils/config.js";
import LoginPage from "../pages/LoginPage.js";
import DashboardPage from "../pages/DashboardPage.js";
import JobsPage from "../pages/JobsPage.js";
import SavedJobsPage from "../pages/SavedJobsPage.js";
import ApplicationsPage from "../pages/ApplicationsPage.js";

// This test logs in as its own fresh student, so start logged out
test.use({ storageState: { cookies: [], origins: [] } });

test("new student can search, save and apply for a job end to end", async ({ page, request }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const jobsPage = new JobsPage(page);
  const savedJobsPage = new SavedJobsPage(page);
  const applicationsPage = new ApplicationsPage(page);

  const student = {
    name: "Journey Test Student",
    email: `journey${Date.now()}@example.com`,
    password: "Test12345"
  };

  // Step 1: Register a fresh student through the API
  const registerResponse = await request.post(`${API_URL}/auth/register`, {
    data: { ...student, role: "student" }
  });

  expect(registerResponse.status()).toBe(201);

  // Step 2: Pick a QA job to search for. Job titles are not unique keys,
  // so choose one whose title appears only once; the UI checks below
  // identify the job by its title.
  const allJobsResponse = await request.get(`${API_URL}/jobs`);
  const qaJobsResponse = await request.get(`${API_URL}/jobs`, {
    params: { search: "QA" }
  });

  expect(allJobsResponse.status()).toBe(200);
  expect(qaJobsResponse.status()).toBe(200);

  const allJobs = await allJobsResponse.json();
  const qaJobs = await qaJobsResponse.json();

  const titleCount = title =>
    allJobs.filter(job => job.title === title).length;

  const job = qaJobs.find(qaJob => titleCount(qaJob.title) === 1);

  expect(job, "No QA job with a unique title in the test data").toBeTruthy();

  const jobTitle = job.title;

  // Step 3: Log in through the UI
  await loginPage.goto();
  await loginPage.login(student.email, student.password);
  await dashboardPage.verifyDashboard();

  // Step 4: Search for the job
  await jobsPage.open();
  await jobsPage.verifyJobsPage();
  await jobsPage.search(jobTitle);

  await expect(jobsPage.jobCard(jobTitle)).toBeVisible();

  // Step 5: Save the job
  await jobsPage.saveJob(jobTitle);

  await expect(jobsPage.statusMessage(jobTitle)).toHaveText(
    "Saved successfully"
  );

  // Step 6: Confirm it appears on the Saved Jobs page
  await savedJobsPage.open();
  await savedJobsPage.verifySavedJobsPage();

  await expect(savedJobsPage.jobCards).toHaveCount(1);
  await expect(savedJobsPage.jobCard(jobTitle)).toBeVisible();

  // Step 7: Apply for the job
  await jobsPage.open();
  await jobsPage.verifyJobsPage();
  await jobsPage.search(jobTitle);
  await jobsPage.applyToJob(jobTitle, "I am interested in this internship.");

  await expect(jobsPage.statusMessage(jobTitle)).toHaveText(
    "Application submitted."
  );

  // Step 8: Confirm it appears in My Applications
  await applicationsPage.open();
  await applicationsPage.verifyApplicationsPage();

  const applicationRow = applicationsPage.applicationRow(jobTitle);

  await expect(applicationRow).toHaveCount(1);
  await expect(applicationRow).toContainText("Submitted");
  await expect(applicationsPage.emptyMessage).toBeHidden();
});
