# 7Solutions QA Automation Assignment (Playwright + TypeScript)

Automated End-to-End (E2E) test suite built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** design pattern.

## Project Structure

```text
├── page/               # Page Object Model classes (locators & page actions)
├── tests/               # E2E test specifications (Positive, Negative, Edge cases)
├── playwright.config.ts # Playwright configuration (browsers, reporters, timeouts)
├── package.json         # Project dependencies and test scripts
└── README.md            # Project documentation & execution instructions
```

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

## Setup & Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/NakarinQA/7solutions-qa-assignment.git
   cd 7solutions-qa-assignment
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running the Tests

- **Run all tests (Headless mode):**

  ```bash
  npx playwright test
  ```

- **Run tests with UI Mode:**

  ```bash
  npx playwright test --ui
  ```

- **Run tests in Headed mode (visible browser):**

  ```bash
  npx playwright test --headed
  ```

- **View HTML Test Report:**
  ```bash
  npx playwright show-report
  ```

## Test Coverage Summary

- **Positive Scenarios:** Validating standard user flows and expected UI behaviors.
- **Negative Scenarios:** Validating error handling, invalid inputs, and boundary conditions.
- **Design Pattern:** Page Object Model (POM) for maintainability, reusability, and clean separation of concerns.
