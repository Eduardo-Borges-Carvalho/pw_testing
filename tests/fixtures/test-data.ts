import { randomUUID } from 'node:crypto';

function createTestPassword(): string {
  return `P-${randomUUID().replace(/-/g, '').slice(0, 14)}!9a`;
}

export type UserFixture = {
  first_name: string;
  last_name: string;
  dob: string;
  phone: string;
  email: string;
  password: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postal_code: string;
  };
};

export const testData = {
  users: {
    validUser: {
      email: 'valid@example.com',
      password: createTestPassword(),
      firstName: 'Taylor',
      lastName: 'Sample'
    },
    completeUser: {
      first_name: 'Taylor',
      last_name: 'Sample',
      dob: '1990-01-01',
      phone: '2025550100',
      email: 'sample@example.com',
      password: createTestPassword(),
      address: {
        street: '100 Example Street',
        city: 'Example City',
        state: 'CA',
        country: 'US',
        postal_code: '94105',
      },
    } satisfies UserFixture,
    updateUser: {
      first_name: 'Casey',
      last_name: 'Updated',
      dob: '1991-02-02',
      phone: '2025550101',
      email: 'updated@example.com',
      password: createTestPassword(),
      address: {
        street: '200 Example Avenue',
        city: 'Sample City',
        state: 'NY',
        country: 'US',
        postal_code: '10001',
      },
    } satisfies UserFixture,
    invalidEmail: {
      email: 'invalidExample.com',
      password: 'wrongpassword'
    },
    invalidUser: {
      email: 'invalid@example.com',
      password: 'wrongpassword'
    },
  },
  products: {
    sampleProduct: {
      name: 'Sample Product',
      price: '$29.99',
      description: 'This is a sample product for testing'
    }
  }
};

export function createUserFixture(
  overrides: Partial<UserFixture> = {},
): UserFixture {
  const base: UserFixture = {
    ...testData.users.completeUser,
    email: `playwright-${randomUUID()}@example.com`,
    password: createTestPassword(),
    address: { ...testData.users.completeUser.address },
  };

  return {
    ...base,
    ...overrides,
    address: { ...base.address, ...overrides.address },
  };
}
