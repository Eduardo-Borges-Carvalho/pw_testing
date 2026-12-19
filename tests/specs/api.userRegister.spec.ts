import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { testData } from '../fixtures/test-data';

const apiBaseUrl =
    process.env.API_BASE_URL ?? 'https://api.practicesoftwaretesting.com';

const email = `playwright-${randomUUID()}@example.com`;
const user = {
            first_name: testData.users.completeUser.first_name,
            last_name: testData.users.completeUser.last_name,
            dob: testData.users.completeUser.dob,
            phone: testData.users.completeUser.phone,
            email: email,
            password: testData.users.completeUser.password,
            address: {
                street: testData.users.completeUser.address.street,
                city: testData.users.completeUser.address.city,
                state: testData.users.completeUser.address.state,
                country: testData.users.completeUser.address.country,
                postal_code: testData.users.completeUser.address.postal_code
            },
        };

let bearerToken: string | undefined;
let id: string | undefined;

test.describe('API for automation exercise from practicesoftwaretesting.com',{ tag: '@serial' }, () => {
    test.describe.configure({ mode: 'serial' });
    test('should register a new user and log in', async ({ request }, testInfo) => {
        test.skip(
            testInfo.project.name !== 'chromium',
            'Run this API test once to avoid duplicate remote registrations',
        );

        const registerResponse = await request.post(
            `${apiBaseUrl}/users/register`,
            { data: user },
        );
        expect(registerResponse.headers()['content-type']).toContain('application/json');
        expect(registerResponse.status()).toBe(201);
        expect(registerResponse.ok()).toBeTruthy();

    });
    test('login with a valid credentials', async ({ request }) => {
        const loginResponse = await request.post(`${apiBaseUrl}/users/login`, {
            data: { 
                email: email,
                password: testData.users.completeUser.password
            },
        });
        expect(loginResponse.headers()['content-type']).toContain('application/json');
        expect(loginResponse.ok()).toBeTruthy();
        expect(loginResponse.status()).toBe(200);

        const loginPayload = await loginResponse.json();
        if (
            loginPayload === null ||
            typeof loginPayload !== 'object' ||
            !('access_token' in loginPayload) ||
            typeof loginPayload.access_token !== 'string' ||
            loginPayload.access_token.length === 0
        ) {
            throw new Error('Login response did not contain a valid access_token');
        }

        bearerToken = loginPayload.access_token;
    });
    test('retrieve user info', async ({ request }) => {
        if (!bearerToken) {
            throw new Error('Cannot fetch user info before obtaining the access token');
        }

        const userInfoResponse = await request.get(`${apiBaseUrl}/users/me`, {
            headers: {
                Authorization: `Bearer ${bearerToken}`,
            },
        });
        expect(userInfoResponse.headers()['content-type']).toContain('application/json');
        expect(userInfoResponse.ok()).toBeTruthy();
        const userInfoJson = await userInfoResponse.json();
        id = userInfoJson.id;
        expect(userInfoJson.email).toEqual(user.email);
        expect(userInfoJson.first_name).toEqual(user.first_name);
        expect(userInfoJson.last_name).toEqual(user.last_name);
        expect(userInfoJson.dob).toEqual(user.dob);
        expect(userInfoJson.phone).toEqual(user.phone);
    });
    test('update user info', async ({request}) => {
        if (!bearerToken) {
            throw new Error('Cannot fetch user info before obtaining the access token');
        }
        const updatedUser = {
            first_name: testData.users.validUser.firstName,
            last_name: testData.users.completeUser.last_name,
            dob: testData.users.completeUser.dob,
            phone: testData.users.completeUser.phone,
            email: email,
            password: testData.users.completeUser.password,
            address: {
                street: testData.users.completeUser.address.street,
                city: testData.users.completeUser.address.city,
                state: testData.users.completeUser.address.state,
                country: testData.users.completeUser.address.country,
                postal_code: testData.users.completeUser.address.postal_code
            },
        };
        const updateResponse = await request.put(`${apiBaseUrl}/users/${id}`,
            {   
                headers: {
                Authorization: `Bearer ${bearerToken}`,
            },
                data:updatedUser
            },
        );
        expect(updateResponse.headers()['content-type']).toContain('application/json');
        expect(updateResponse.status()).toBe(200);
        const updatedInfoJson = await updateResponse.json();
        expect(updatedInfoJson).toEqual({"success":true});
    });
});