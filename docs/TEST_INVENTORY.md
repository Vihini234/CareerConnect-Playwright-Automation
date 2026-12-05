# CareerConnect – Test Inventory

Generated from the test files in `tests/`. Regenerate the plain list with:

```bash
npx playwright test --list > docs/TEST_CASE_LIST.txt
```

**Total:** 40 entries in 14 files (39 tests + 1 authentication setup step).

## auth.setup.js

- authenticate as student

## application-submit-api.spec.js

- **Suite:** Application Submission API Tests
- Should reject application without login
- Should submit an application successfully
- Should reject duplicate application

## applications-api.spec.js

- **Suite:** Applications API Tests
- Should reject student applications request without token
- Should reject company applications request without token
- Should reject student access to company applications
- Should reject student from updating application status
- Should allow company to retrieve its applications
- Should reject an invalid application status
- Should reject updating a nonexistent application
- Should reject an update when status is missing

## applications.spec.js

- student can open application tracker

## auth.spec.js

- student can open registration screen
- login form validates required fields
- user cannot login with an invalid email
- user cannot login with an incorrect password

## jobs-api.spec.js

- **Suite:** Jobs API Tests
- Should retrieve all available jobs
- Should search jobs by keyword
- Should filter jobs by category

## jobs.spec.js

- jobs page displays search and filter controls after login

## login-api.spec.js

- **Suite:** Login API Tests
- Should login successfully with valid credentials
- Should reject an incorrect password
- Should reject an unknown email
- Should reject an empty password

## profile.spec.js

- profile page exposes student profile form

## registration-api.spec.js

- **Suite:** Registration API Tests
- Should register a student successfully
- Should reject registration without a name
- Should reject a short password
- Should reject an invalid account type

## registration.spec.js

- registration page displays all required fields
- registration form requires a full name

## saved-jobs-api.spec.js

- **Suite:** Saved Jobs API Authentication Tests
- Should reject saved jobs request without a token
- Should reject save job request without a token
- Should reject remove saved job request without a token
- Should reject request with an invalid token
- Should return an empty saved jobs list for a new student
- Should save and remove a job successfully

## saved-jobs.spec.js

- student can open saved opportunities

## student-journey.spec.js

- new student can search, save and apply for a job end to end
