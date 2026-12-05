# CareerConnect – Test Execution Summary

## 1. Overview

**Project:** CareerConnect  
**Automation Framework:** Playwright  
**Programming Language:** JavaScript  
**Browser:** Chromium  
**Execution Type:** UI and API Automation  
**CI/CD Platform:** GitHub Actions  

## 2. Local Test Execution Results

Results of two consecutive local runs of the full suite (`npm test`, Chromium, 6 workers) on 3 December 2026, against the CareerConnect application started from its own repository with the `careerconnect.sql` sample data loaded. Both runs gave identical results.

| Metric | Result |
|---|---:|
| Total Tests | 40 |
| Passed | 40 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |
| Pass Rate | 100% |

**Execution Duration:** 10.9 seconds (run 1) and 16.4 seconds (run 2).

To check that no test depends on test order or on data left by earlier runs, the suite was also run once with a single worker (25.1 seconds) and once with every test in parallel (14.3 seconds). Both passed all 40 entries.

The total of 40 is 39 test cases plus the `authenticate as student` setup step, which Playwright reports as a test.

| Group | Count |
|---|---:|
| Authentication setup (`tests/auth.setup.js`) | 1 |
| UI tests, including the end-to-end student journey | 11 |
| API tests | 28 |

## 3. Testing Coverage

The automated test suite covers:

- Student authentication
- Student registration
- Jobs listing and filtering
- Student profile
- Saved opportunities
- Application submission
- Application management
- End-to-end student journey (register, log in, search, save, apply)
- API authentication and authorization
- Negative API scenarios

## 4. CI/CD Execution

The project integrates Playwright tests with GitHub Actions.

The workflow performs the following activities:

1. Checks out the automation repository.
2. Checks out the CareerConnect application.
3. Sets up Node.js.
4. Installs project dependencies.
5. Installs Playwright browsers.
6. Initializes the test database.
7. Starts the backend and frontend.
8. Waits for application availability.
9. Executes Playwright tests.
10. Uploads test reports and diagnostic artifacts.

**CI status:** Successful workflow execution was observed in the shared GitHub Actions screenshot.

## 5. Reporting and Test Evidence

The framework uses:

- Playwright HTML Report
- List Reporter
- Screenshots on test failure
- Trace collection on first retry
- GitHub Actions execution logs
- Uploaded CI artifacts

## 6. Conclusion

Both local runs on 3 December 2026 passed all 40 entries (39 tests and the setup step), with no failures, skips or flaky tests. No tests are marked as expected failures, and no application defects were found.

The suite was also run twice against a fresh database built the same way as in CI (`database/setup.sql` plus the application's `careerconnect.sql` only, 24 internships), with `CI=1` so retries were enabled. Both runs passed all 40 entries with no flaky tests. All five tables in that database are identical to the application's development database (`SHOW CREATE TABLE` compared table by table).

During this cycle, three test-side issues were found and fixed (none was an application defect):

- `database/setup.sql` did not match the application's database schema. Most visibly, `applications.status` defaulted to 'Under Review', whereas the application's database uses `ENUM('Submitted','Under Review','Shortlisted','Rejected','Accepted') DEFAULT 'Submitted'`, so in CI every new application started with the wrong status. Column types, enums, lengths, keys and collation also differed. The CareerConnect repository ships only sample data, so `setup.sql` now recreates the application's schema exactly.
- The category filter test used the category "IT", which does not exist in the sample data. The API returned an empty list, so the test checked nothing. It now uses "IT Support" and requires at least one result.
- The end-to-end journey test identified its job by title, but two different jobs can share a title (for example "QA Engineer Intern"). It now picks a QA job whose title is unique in the data.

The GitHub Actions workflow was also observed completing successfully. Further regression testing and test coverage expansion are recommended as the application evolves.

## 7. Future Improvements

- Add cross-browser testing.
- Expand application management UI tests.
- Add more negative and boundary-value scenarios.
- Introduce test data management.
- Improve defect tracking and evidence collection.
- Add scheduled regression execution.
- Monitor test stability across repeated CI runs.
