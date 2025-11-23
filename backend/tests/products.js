const request = require('supertest');
const app = require('../server');

describe('Products API', () => {
  it('should get products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
  });
});