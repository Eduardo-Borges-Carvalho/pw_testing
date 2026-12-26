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
      "phone":"21999556666",
      "email":"ed@hotmail.com",
      "password":"Pabecido1!",
      "address":{
        "street":"R. Maximiano Amaral",
        "city":"Vila Melinda do Norte",
        "state":"Bahia",
        "country":"BR",
        "postal_code":"20271065"}
    },
    updateUser: {
      "first_name":"Carlos",
      "last_name":"updated",
      "dob":"1990-01-01",
      "phone":"21999885555",
      "email":"ed@gmail.com",
      "password":"Pabecido2!",
      "address":{
        "street":"R. Carlos Prestes",
        "city":"Lumiar",
        "state":"Rio de Janeiro",
        "country":"US",
        "postal_code":"20222100"}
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
  }
};
