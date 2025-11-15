# SauceDemo Automated Test Suite

A comprehensive, well-structured automated test suite for the SauceDemo e-commerce website using Playwright and TypeScript. This test suite demonstrates best practices in test automation including Page Object Model pattern, test data management, comprehensive assertions, and detailed reporting.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Test Coverage](#test-coverage)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Framework Architecture](#framework-architecture)
- [Best Practices Implemented](#best-practices-implemented)
- [Configuration](#configuration)
- [CI/CD Integration](#cicd-integration)

## 🎯 Overview

This test suite automates the customer checkout flow on [SauceDemo](https://www.saucedemo.com/), a demo e-commerce website. The suite validates the complete user journey from login to order completion, ensuring all critical checkout steps function correctly.

**Key Highlights:**
- ✅ **9 Comprehensive Test Scenarios** covering all aspects of checkout flow
- ✅ Complete end-to-end checkout flow validation
- ✅ Random product selection (3 items) with data integrity checks
- ✅ Product details, prices, and cart badge verification
- ✅ Order summary calculations and navigation flow validation
- ✅ UI elements visibility and functionality checks
- ✅ Comprehensive assertions at each step
- ✅ Professional Page Object Model implementation
- ✅ Detailed test reporting with multiple formats

## ✨ Features

### Test Framework Features
- **Playwright** - Modern, fast, and reliable browser automation
- **TypeScript** - Type-safe test development
- **Page Object Model (POM)** - Maintainable and reusable page objects
- **Test Data Management** - Centralized test data configuration
- **Multiple Reporters** - HTML, JSON, JUnit, and List reporters
- **Proper Waits** - No hardcoded waits, using Playwright's built-in waiting mechanisms

### Test Quality Features
- **Comprehensive Assertions** - Validates each step of the checkout process
- **Test Steps** - Clear test step organization for better readability
- **Error Handling** - Proper error messages and debugging information
- **Screenshots & Videos** - Automatic capture on test failures
- **Trace Viewer** - Detailed execution traces for debugging

## 📊 Test Coverage

The test suite includes **9 comprehensive positive test scenarios** covering all aspects of the checkout flow:

### 1. Complete Checkout Flow with 3 Random Products
- **Login Verification**: User successfully logs into the application and verifies navigation to products page
- **Product Selection**: Selects 3 random products from inventory, adds to cart, verifies cart badge count, ensures unique product selection
- **Cart Verification**: Navigates to cart, verifies correct number of items, validates selected products match cart contents
- **Checkout Process**: Fills checkout information, verifies checkout overview, validates order summary (subtotal, tax, total), completes checkout, verifies successful order completion

### 2. Product Selection and Cart Functionality
- Validates product page loading
- Verifies product selection mechanism
- Tests cart functionality independently
- Validates product names in cart

### 3. Product Details Display and Validation
- Verifies product names are displayed correctly
- Validates product prices are displayed
- Checks price format validation ($XX.XX)
- Ensures product information completeness

### 4. Cart Badge Incremental Updates
- Verifies cart badge updates when adding first product
- Verifies cart badge updates when adding second product
- Verifies cart badge updates when adding third product
- Validates real-time badge count updates

### 5. Product Price Consistency Across Pages
- Captures product prices from products page
- Verifies prices match in cart page
- Validates price consistency across different pages
- Ensures data integrity throughout the flow

### 6. Checkout Overview Details Verification
- Verifies checkout overview page displays correctly
- Validates items are displayed in overview
- Checks summary sections (Subtotal, Tax, Total) are present
- Ensures all required information is visible

### 7. Order Summary Calculations
- Validates subtotal calculation
- Validates tax calculation
- Validates total calculation
- Verifies mathematical accuracy (Total = Subtotal + Tax)
- Ensures all values are positive

### 8. Navigation Flow Between Pages
- Verifies Login → Products page navigation
- Verifies Products → Cart navigation
- Verifies Cart → Checkout navigation
- Verifies Checkout → Overview navigation
- Verifies Overview → Completion navigation
- Validates URL changes at each step

### 9. UI Elements Visibility and Functionality
- Verifies products page elements (cart link, products)
- Verifies cart page elements (checkout button, continue shopping)
- Verifies checkout page elements (input fields, buttons)
- Ensures all interactive elements are visible and functional

**Total Test Scenarios**: 9  
**All Tests**: Positive/Happy Path (No negative scenarios as per requirements)

## 📁 Project Structure

```
SDET-Lean/
├── config/
│   └── test-data.ts          # Centralized test data and constants
├── pages/                     # Page Object Model classes
│   ├── LoginPage.ts          # Login page interactions
│   ├── ProductsPage.ts       # Products page interactions
│   ├── CartPage.ts           # Shopping cart page interactions
│   └── CheckoutPage.ts       # Checkout process interactions
├── tests/
│   └── checkout.spec.ts      # Test specifications
├── playwright.config.ts       # Playwright configuration
├── package.json              # Project dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

### Directory Descriptions

- **`config/`** - Contains test data, constants, and configuration files
- **`pages/`** - Page Object Model classes for each page/module
- **`tests/`** - Test specification files
- **`playwright-report/`** - Generated HTML test reports (git-ignored)
- **`test-results/`** - Test execution results, screenshots, videos (git-ignored)

## 🔧 Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** - Version 16.x or higher (LTS recommended)
- **npm** - Comes bundled with Node.js
- **Git** - For cloning the repository

## 📦 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd SDET-Lean
   ```

2. **Install dependencies**:
   ```bash
npm ci
   ```

3. **Install Playwright browsers**:
   ```bash
npx playwright install --with-deps
```

   This installs Chromium, Firefox, and WebKit browsers along with their dependencies.

## 🚀 Running Tests

### Run All Tests
```bash
npm test
```

Or directly with Playwright:
```bash
npx playwright test
```

### Run Tests in Headed/Headless Mode
Tests run in **headed mode by default** (browser visible). To run in headless mode:
```bash
npx playwright test --headed=false
```

Or modify `headless: true` in `playwright.config.ts`.

### Run Specific Test File
```bash
npx playwright test tests/checkout.spec.ts
```

### Run Tests with UI Mode
```bash
npx playwright test --ui
```

### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

## 📈 Test Reports

### HTML Report
After test execution, view the detailed HTML report:
```bash
npm run show-report
```

Or directly:
```bash
npx playwright show-report playwright-report
```

The HTML report includes:
- Test execution timeline
- Screenshots and videos (on failure)
- Step-by-step execution details
- Error messages and stack traces

### Other Reports
The framework generates multiple report formats:
- **HTML Report** - `playwright-report/index.html`
- **JSON Report** - `test-results/results.json`
- **JUnit XML** - `test-results/junit.xml` (for CI/CD integration)
- **Console Output** - List reporter for terminal output

## 🏗️ Framework Architecture

### Page Object Model (POM) Pattern

The framework follows the Page Object Model pattern, which provides:

1. **Separation of Concerns** - Each page has its own class
2. **Reusability** - Page methods can be reused across tests
3. **Maintainability** - Changes to UI only require updates in one place
4. **Readability** - Tests are clean and easy to understand

#### Page Objects

- **`LoginPage`** - Handles login functionality
  - `goto()` - Navigate to login page
  - `login()` - Perform login
  - `verifyLoginSuccess()` - Verify successful login

- **`ProductsPage`** - Handles product selection
  - `getProductCount()` - Get total products
  - `getProductName(index)` - Get product name by index
  - `getProductPrice(index)` - Get product price by index
  - `addProductToCart(index)` - Add product to cart by index
  - `selectRandomProducts(count)` - Select random products
  - `goToCart()` - Navigate to cart
  - `verifyCartBadgeCount(expectedCount)` - Verify cart badge count

- **`CartPage`** - Handles cart operations
  - `getCartItemCount()` - Get count of items in cart
  - `getCartProductNames()` - Get all product names from cart
  - `getCartProductPrices()` - Get all product prices from cart
  - `verifyCartItemCount(expectedCount)` - Verify cart item count
  - `verifyCartContainsProducts(expectedNames)` - Verify products in cart
  - `verifyCartIsNotEmpty()` - Verify cart is not empty
  - `proceedToCheckout()` - Proceed to checkout

- **`CheckoutPage`** - Handles checkout process
  - `fillCheckoutInformation(firstName, lastName, postalCode)` - Fill customer info
  - `continueToOverview()` - Proceed to checkout overview
  - `verifyCheckoutOverview()` - Verify overview page is displayed
  - `getSummaryValues()` - Get summary values (subtotal, tax, total)
  - `verifyItemsInOverview(expectedCount)` - Verify items in overview
  - `finishCheckout()` - Complete checkout
  - `verifyCheckoutComplete(expectedMessage)` - Verify completion
  - `getCompletionMessage()` - Get completion message

### Test Data Management

Test data is centralized in `config/test-data.ts`:
- User credentials
- Customer information
- Test constants
- Expected values

This approach makes it easy to:
- Update test data in one place
- Maintain different test environments
- Add new test data without modifying tests

## 🎓 Best Practices Implemented

### 1. **Page Object Model Pattern**
   - Separate page objects for each page/module
   - Encapsulated locators and methods
   - Reusable page methods

### 2. **Test Organization**
   - Clear test descriptions
   - Test steps using `test.step()`
   - Logical test grouping with `test.describe()`

### 3. **Assertions**
   - Comprehensive assertions at each step
   - Multiple verification points
   - Clear assertion messages

### 4. **Wait Strategies**
   - No hardcoded `waitForTimeout()`
   - Using Playwright's auto-waiting
   - Explicit waits with `expect()` assertions

### 5. **Code Quality**
   - TypeScript for type safety
   - JSDoc comments for documentation
   - Consistent naming conventions
   - Clean code structure

### 6. **Reporting**
   - Multiple reporter formats
   - Screenshots on failure
   - Video recording on failure
   - Trace viewer for debugging

### 7. **Configuration**
   - Centralized configuration
   - Environment-specific settings
   - Reusable test data

## ⚙️ Configuration

### Playwright Configuration (`playwright.config.ts`)

Key configuration options:
- **Timeout**: 30 seconds per test
- **Expect Timeout**: 5 seconds for assertions
- **Retries**: 2 retries on CI, 0 locally
- **Workers**: 1 worker on CI, parallel locally
- **Reporters**: HTML, List, JSON, JUnit
- **Screenshots**: Only on failure
- **Videos**: Always recorded (`on`)
- **Traces**: On first retry
- **Headless Mode**: Disabled by default (tests run in headed mode)
- **Base URL**: https://www.saucedemo.com
- **Viewport**: 1280x720 (Desktop Chrome)

### Test Data Configuration (`config/test-data.ts`)

Customize test data:
- User credentials
- Customer information
- Test constants
- Expected messages

## 🔄 CI/CD Integration

The framework is ready for CI/CD integration with:
- JUnit XML reports for test result parsing
- JSON reports for programmatic access
- Screenshot and video artifacts
- Configurable retries and timeouts

### GitHub Actions Example

A GitHub Actions workflow can be configured to:
1. Install dependencies
2. Install Playwright browsers
3. Run tests
4. Upload test reports as artifacts
5. Publish test results

## 📝 Test Execution Flow

```
1. Navigate to SauceDemo
   ↓
2. Login with credentials
   ↓
3. Verify login success
   ↓
4. Select 3 random products
   ↓
5. Verify cart badge count
   ↓
6. Navigate to cart
   ↓
7. Verify cart contents
   ↓
8. Proceed to checkout
   ↓
9. Fill checkout information
   ↓
10. Verify checkout overview
    ↓
11. Complete checkout
    ↓
12. Verify order completion
```

## 🐛 Troubleshooting

### Common Issues

1. **Tests fail with timeout errors**
   - Check internet connection
   - Verify SauceDemo website is accessible
   - Increase timeout in `playwright.config.ts`

2. **Browsers not found**
   - Run `npx playwright install --with-deps`

3. **TypeScript errors**
   - Ensure Node.js version is 16+ 
   - Run `npm ci` to reinstall dependencies

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [SauceDemo Website](https://www.saucedemo.com/)

## 📄 License

This project is for educational and demonstration purposes.

---

**Note**: This test suite is designed for the SauceDemo demo website and follows best practices for test automation. The framework structure can be extended for additional test scenarios as needed.
