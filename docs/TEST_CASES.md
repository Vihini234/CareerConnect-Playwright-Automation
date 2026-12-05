# CareerConnect – Test Cases

## 1. Authentication – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_AUTH_001 | Student opens registration screen | Registration screen is displayed |
| TC_AUTH_002 | Submit login form with empty fields | User stays on the login page, no token is stored and the email field reports `valueMissing` |
| TC_AUTH_003 | Login using an invalid email | Error "Email or password is incorrect." is shown and the user stays on the login page |
| TC_AUTH_004 | Login using an incorrect password | Error "Email or password is incorrect." is shown and the user stays on the login page |

## 2. Registration – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_REG_001 | Display registration form fields | All required fields are displayed |
| TC_REG_002 | Submit registration without full name | Form validation is displayed |

## 3. Jobs – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_JOB_001 | Open jobs page after login | Jobs page is displayed with search and filter controls |

## 4. Profile – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_PRO_001 | Open student profile page | Student profile form is displayed |

## 5. Saved Jobs – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_SAV_001 | Open saved opportunities | Heading is displayed and the page shows either the saved job cards (matching the API response) or the empty state |

## 6. Applications – UI Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_APP_001 | Open application tracker | "My applications" heading and the applications table are displayed |

## 7. Student Journey – End-to-End Test

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_E2E_001 | Register a new student through the API, log in through the UI, search for a QA job with a unique title, save it and apply to it | The job appears on the Saved Jobs page, and appears once in My Applications with status "Submitted" |

## 8. Login – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_LOG_001 | Login with valid credentials | Login succeeds |
| TC_API_LOG_002 | Login with incorrect password | Request is rejected |
| TC_API_LOG_003 | Login using an unknown email | Request is rejected |
| TC_API_LOG_004 | Login with an empty password | Request is rejected |

## 9. Registration – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_REG_001 | Register a student successfully | Student account is created |
| TC_API_REG_002 | Register without a name | Request is rejected |
| TC_API_REG_003 | Register with a short password | Request is rejected |
| TC_API_REG_004 | Register with an invalid account type | Request is rejected |

## 10. Jobs – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_JOB_001 | Retrieve available jobs | Jobs are returned |
| TC_API_JOB_002 | Search jobs by keyword "QA" | At least one job is returned, and every job contains "qa" (case-insensitive) in its title, company name or description (the fields the API searches) |
| TC_API_JOB_003 | Filter jobs by category "IT Support" | At least one job is returned and every job has category "IT Support" |

## 11. Saved Jobs – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_SAV_001 | Retrieve saved jobs without authentication | Request is rejected |
| TC_API_SAV_002 | Save a job without authentication | Request is rejected |
| TC_API_SAV_003 | Remove a saved job without authentication | Request is rejected |
| TC_API_SAV_004 | Use an invalid authentication token | Request is rejected |
| TC_API_SAV_005 | Retrieve saved jobs for a new student | Empty saved jobs list is returned |
| TC_API_SAV_006 | Save and remove a job successfully | Both operations succeed |

## 12. Application Submission – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_APP_001 | Submit an application without login | Request is rejected |
| TC_API_APP_002 | Submit an application successfully | Application is created |
| TC_API_APP_003 | Submit a duplicate application | Duplicate application is rejected |

## 13. Application Management – API Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC_API_APM_001 | Retrieve student applications without a token | Request is rejected |
| TC_API_APM_002 | Retrieve company applications without a token | Request is rejected |
| TC_API_APM_003 | Student attempts to access company applications | Access is rejected |
| TC_API_APM_004 | Student attempts to update application status | Access is rejected |
| TC_API_APM_005 | Company retrieves its applications | Applications are returned |
| TC_API_APM_006 | Update application using an invalid status | Request is rejected |
| TC_API_APM_007 | Update a nonexistent application | 404 "Application not found." is returned |
| TC_API_APM_008 | Update an application without a status | 400 "Invalid status." is returned |

---

## Test Execution Notes

- Automation framework: Playwright
- Browser: Chromium
- Logged-in UI tests reuse a shared student session created by `tests/auth.setup.js` (storageState)
- Full suite: `npm test` · UI only: `npm run test:ui` · API only: `npm run test:api`
- HTML report: `npm run report`
- Total: 39 test cases, plus 1 authentication setup step (40 entries in the Playwright report)
