/**
 * Test Data Configuration
 * Centralized test data for SauceDemo tests
 */

export const TestUsers = {
  STANDARD_USER: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
} as const;

export const TestCustomerInfo = {
  FIRST_NAME: 'Nihar',
  LAST_NAME: 'Ranjan',
  POSTAL_CODE: '753014',
} as const;

export const TestConstants = {
  EXPECTED_CART_ITEMS: 3,
  BASE_URL: 'https://www.saucedemo.com/',
  EXPECTED_SUCCESS_MESSAGE: 'Thank you for your order!',
} as const;

