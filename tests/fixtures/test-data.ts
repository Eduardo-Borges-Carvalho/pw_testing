export const testData = {
  users: {
    validUser: {
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe'
    },
    completeUser: {
      "first_name":"Eduardo",
      "last_name":"Teste",
      "dob":"1980-10-10",
      "phone":"21999328354",
      "email":"ed_kna@hotmail.com",
      "password":"Pabecido1!",
      "address":{
        "street":"R. Maximiano Amaral",
        "city":"Vila Melinda do Norte",
        "state":"Bahia",
        "country":"BR",
        "postal_code":"20271065"}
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
