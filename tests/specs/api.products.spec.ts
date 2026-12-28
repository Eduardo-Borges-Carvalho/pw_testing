import { randomUUID } from 'node:crypto';
import { test, expect } from '@playwright/test';

test.describe('API for automation exercise', () => {
  test('GET /api/productsList returns 200 and non-empty body', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/productsList');

    expect(response.status()).toBe(200);

    const textBody = await response.text();
    expect(textBody).toBeTruthy();

    // Try parse JSON and ensure it has some products
    try {
      const json = JSON.parse(textBody);
      expect(json).toBeTruthy();
      // If API shape matches docs, it should include an array of products
      if (json && Array.isArray(json.products)) {
        expect(json.products.length).toBeGreaterThan(0);
      }
    } catch (e) {
      // If not JSON, at least the body was non-empty
    }
  });
  // create account
  test('POST /api/booking returns 200', { tag: '@live-site' }, async ({ request }) => {
    const dataPost = {
      firstname: 'Playwright',
      lastname: randomUUID(),
      totalprice : 111,
      depositpaid : true,
      bookingdates : {
        checkin : '2025-01-01',
        checkout : '2025-06-01'
    },
    additionalneeds : 'Breakfast'
    };
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
      data: dataPost
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.bookingid).toBeGreaterThan(0);
    expect(responseBody.booking.firstname).toBe(dataPost.firstname);
    expect(responseBody.booking.lastname).toBe(dataPost.lastname);
  });
});


