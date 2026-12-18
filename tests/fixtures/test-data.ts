export const testData = {
  users: {
    validUser: {
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe'
    },
    invalidEmail: {
      email: 'invalidExample.com',
      password: 'wrongpassword'
    },
    invalidUser: {
      email: 'invalid@example.com',
      password: 'wrongpassword'
    }
  },
  products: {
    sampleProduct: {
      name: 'Sample Product',
      price: '$29.99',
      description: 'This is a sample product for testing'
    }
  }/*,
  urls: {
    homePage: 'https://practicesoftwaretesting.com/',
    loginPage: 'https://www.theguarantors.com/login',
    productPage: 'https://www.theguarantors.com/products'
  }*/
};
