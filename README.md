# CareerConnect – Playwright Test Automation Framework

[![CareerConnect Playwright Tests](https://github.com/Vihini234/CareerConnect-Playwright-Automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Vihini234/CareerConnect-Playwright-Automation/actions/workflows/playwright.yml)

**[View latest test report](https://vihini234.github.io/CareerConnect-Playwright-Automation/)** · **Application under test: [CareerConnect](https://github.com/Vihini234/CareerConnect)**

An end-to-end and API test automation framework for the CareerConnect internship discovery platform, built using Playwright and JavaScript.

The project demonstrates UI automation, API testing, Page Object Model (POM), negative testing, and Continuous Integration using GitHub Actions.

## Project Overview

CareerConnect is an internship discovery platform where students can register, log in, browse internship opportunities, save jobs, manage profiles, and submit applications.

This repository contains the automated testing framework developed to validate the application's functionality and API behaviour.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API test automation |
| JavaScript | Automation scripting |
| Node.js | Runtime environment |
| Page Object Model | Test architecture |
| Chromium | Browser automation |
| GitHub Actions | CI/CD |
| MySQL | Test application database |
| Git and GitHub | Version control |

## Project Structure

```text
CareerConnect-Playwright-Automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── database/
│   └── setup.sql
│
├── pages/
│   ├── ApplicationsPage.js
│   ├── DashboardPage.js
│   ├── JobsPage.js
│   ├── LoginPage.js
│   ├── ProfilePage.js
│   ├── RegistrationPage.js
│   └── SavedJobsPage.js
│
├── tests/
│   ├── auth.setup.js            # logs in once and saves the student session
│   ├── auth.spec.js
│   ├── registration.spec.js
│   ├── jobs.spec.js
│   ├── profile.spec.js
│   ├── saved-jobs.spec.js
│   ├── applications.spec.js
│   ├── student-journey.spec.js  # end-to-end: register → search → save → apply
│   └── *-api.spec.js            # API tests
│
├── utils/
│   └── config.js                # API_URL from the environment
│
├── docs/
│   ├── images/
│   ├── TEST_PLAN.md
│   ├── TEST_CASES.md
│   ├── TEST_INVENTORY.md
│   ├── TEST_CASE_LIST.txt
│   ├── RTM.md
│   ├── BUG_REPORTS.md
│   └── TEST_EXECUTION_SUMMARY.md
│
├── .env.example
├── playwright.config.js
├── package.json
└── README.md
```

## Testing Scope

### UI Automation

- Student registration
- Login form validation
- Invalid login scenarios
- Jobs page navigation
- Search and filter controls
- Student profile page
- Saved opportunities
- Application tracker
- End-to-end student journey: register, log in, search, save and apply for a job

### API Automation

- Login API
- Registration API
- Jobs API
- Saved jobs API
- Application submission API
- Application management API

### Negative Testing

- Invalid login credentials
- Missing required fields
- Invalid account types
- Unauthorized API requests
- Invalid authentication tokens
- Duplicate application submissions
- Invalid application status values

## Framework Design

The framework follows the Page Object Model (POM).

- **Pages:** Store page-specific locators and reusable actions.
- **Tests:** Contain test scenarios and assertions.
- **Configuration:** Defines browser, base URL, retries, reporting and execution settings. URLs and credentials come from environment variables.
- **Shared login:** `tests/auth.setup.js` logs in once as the test student and saves the session to `playwright/.auth/student.json` (storageState). Logged-in UI tests reuse it; logged-out tests (`auth.spec.js`, `registration.spec.js`, `student-journey.spec.js`) start with an empty session.
- **GitHub Actions:** Executes automated tests in a CI environment.

## Running Tests Locally

These steps start the CareerConnect application and run the tests against it. The application and the tests live in two separate repositories.

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [Git](https://git-scm.com/)
- MySQL 8 or MariaDB (for example, the MySQL server included in [XAMPP](https://www.apachefriends.org/))

### 1. Clone both repositories side by side

```bash
git clone https://github.com/Vihini234/CareerConnect.git
git clone https://github.com/Vihini234/CareerConnect-Playwright-Automation.git
```

You should end up with:

```text
your-folder/
├── CareerConnect/                        # application under test
└── CareerConnect-Playwright-Automation/  # this repository
```

### 2. Start MySQL

Start your MySQL server. With XAMPP, open the XAMPP Control Panel and click **Start** next to **MySQL**. The commands below assume the `root` user with a blank password, which is the XAMPP default. If your `root` user has a password, add `-p` to each `mysql` command.

On Windows with XAMPP, the `mysql` client is at `C:\xampp\mysql\bin\mysql.exe`. Either add that folder to your `PATH` or use the full path in place of `mysql`.

### 3. Create the database and load the sample data

Run these from `your-folder/`. Import each file once: the sample data script adds the internships again every time it runs.

```bash
# Creates the careerconnect database and its tables
mysql -u root < CareerConnect-Playwright-Automation/database/setup.sql

# Adds the demo companies and internships
mysql -u root careerconnect < CareerConnect/database/careerconnect.sql
```

> In PowerShell, `<` redirection is not supported. Use
> `Get-Content CareerConnect-Playwright-Automation\database\setup.sql | mysql -u root`
> and `Get-Content CareerConnect\database\careerconnect.sql | mysql -u root careerconnect`,
> or run the commands from Command Prompt / Git Bash.

### 4. Configure the backend

Copy `CareerConnect/backend/.env.example` to `CareerConnect/backend/.env` and set:

```text
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=careerconnect
JWT_SECRET=<any long random string>
```

Leave `DB_PASSWORD` blank if your `root` user has no password.

### 5. Start the backend and the frontend

Use two separate terminals and leave both running.

```bash
# Terminal 1 – API on http://localhost:5000
cd CareerConnect/backend
npm install
npm start
```

```bash
# Terminal 2 – web app on http://localhost:5173
cd CareerConnect/frontend
npm install
npm run dev
```

Check that both are up: <http://localhost:5000/api/health> should return `{"status":"ok", ...}` and <http://localhost:5173> should show the login page.

### 6. Register the test student

The UI tests log in with this account. Create it once:

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Playwright Test Student\",\"email\":\"playwright@example.com\",\"password\":\"Test12345\",\"role\":\"student\"}"
```

In PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/register -ContentType "application/json" -Body '{"name":"Playwright Test Student","email":"playwright@example.com","password":"Test12345","role":"student"}'
```

If it reports that the account already exists, the account is already set up.

### 7. Configure the test environment

In a third terminal:

```bash
cd CareerConnect-Playwright-Automation
cp .env.example .env
```

(In PowerShell: `Copy-Item .env.example .env`.)

Then edit `.env` so the credentials match the student from step 6:

| Variable | Value |
|---|---|
| `BASE_URL` | `http://localhost:5173` |
| `API_URL` | `http://localhost:5000/api` |
| `TEST_EMAIL` | `playwright@example.com` |
| `TEST_PASSWORD` | `Test12345` |

`.env` is ignored by git, so your credentials stay local.

### 8. Install the test dependencies and run the tests

```bash
npm ci
npx playwright install chromium
npm test
```

| Command | What it runs |
|---|---|
| `npm test` | Full suite |
| `npm run test:ui` | UI specs only (including the end-to-end journey) |
| `npm run test:api` | API specs only (`*-api.spec.js`) |
| `npm run report` | Opens the HTML report from the last run |

## Test Report

![Playwright HTML report](docs/images/playwright-report.png)

The report from the latest CI run on `main` is published to GitHub Pages: [View latest test report](https://vihini234.github.io/CareerConnect-Playwright-Automation/).

To open the report from your last local run:

```bash
npm run report
```

The framework is configured to use:

- List reporter
- HTML reporter
- Screenshots on test failure
- 2 retries on CI (none locally), with a trace collected on the first retry

## Continuous Integration – GitHub Actions

The project uses GitHub Actions to automate test execution.

The workflow is triggered by:

- Pushes to the `main` branch
- Pull requests targeting `main`
- Manual workflow dispatch

The workflow:

1. Checks out the automation repository.
2. Checks out the CareerConnect application.
3. Configures Node.js.
4. Installs dependencies and Playwright browsers.
5. Initializes the test database.
6. Starts the application backend and frontend.
7. Executes Playwright tests.
8. Uploads test reports and diagnostic artifacts.
9. Publishes the HTML report to GitHub Pages (pushes to `main` and manual runs only, not pull requests).

View workflow executions:

[GitHub Actions – Workflow Runs](https://github.com/Vihini234/CareerConnect-Playwright-Automation/actions)

## Test Execution Results

Two consecutive local runs of the full suite on 3 December 2026 gave identical results:

| Metric | Result |
|---|---:|
| Total Tests | 40 |
| Passed | 40 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |
| Pass Rate | 100% |

The total is 39 tests (11 UI, 28 API) plus the authentication setup step, which Playwright reports as a test. No tests are marked as expected failures.

The GitHub Actions workflow has also completed successfully in the observed runs. Local and CI results should be evaluated separately because they represent different execution environments.

## QA Documentation

Detailed project documentation is available in the `docs/` directory:

- [Test Plan](docs/TEST_PLAN.md)
- [Test Cases](docs/TEST_CASES.md)
- [Test Inventory](docs/TEST_INVENTORY.md)
- [Requirement Traceability Matrix](docs/RTM.md)
- [Bug Reports](docs/BUG_REPORTS.md)
- [Test Execution Summary](docs/TEST_EXECUTION_SUMMARY.md)

## Future Enhancements

- Cross-browser automation with Firefox and WebKit
- Additional UI and API test coverage
- Improved test data management
- Automated regression execution
- Enhanced test reporting
- Defect tracking and evidence management

## Author

**Vihini Wathsiluni Ranasingha**

GitHub: [Vihini234](https://github.com/Vihini234)

Project Repository: [CareerConnect Playwright Automation](https://github.com/Vihini234/CareerConnect-Playwright-Automation).
