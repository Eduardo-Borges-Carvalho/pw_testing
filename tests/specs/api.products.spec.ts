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
  test('POST /api/booking returns 200', async ({ request }) => {
    //get Token
    const authPayload = {
      username: 'admin',
      password: 'password123'
    };
    const authResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
      data: authPayload
    });
    const authJson = await authResponse.json();
    const token = authJson.token;

    //get the booking id
    const IdParam = {
      firstname: 'John',
      lastname: 'Doe'
    };
    const getResponse = await request.get('https://restful-booker.herokuapp.com/booking', {
      params: IdParam
    });
    const getJson = await getResponse.json();
    const bookingId = getJson.bookingid;

    // delete the booking if bookingId exists
    if (bookingId && bookingId > 0) {
      const deleteResponse = await request.delete('https://restful-booker.herokuapp.com/booking/'+ bookingId, {
        headers: {
          Authorization: token
        }
      });
      expect(deleteResponse.status()).toBe(200);
    }
    
    //add the booking data
    const dataPost = {
      firstname : 'John',
      lastname : 'Doe',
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

    const textBody = await response.text();
    expect(textBody).toBeTruthy();
    expect(textBody).toContain('John');
  });
});


