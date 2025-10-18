const request = require('supertest');
const app = require('../app');

describe('API endpoints', () => {
  test('GET /ping should respond 200 with empty body', async () => {
    const res = await request(app).get('/ping');
    expect(res.status).toBe(200);
    // body should be empty (either empty string or undefined)
    expect(res.text === '' || res.text === undefined).toBeTruthy();
  });

  test('GET /about should respond 200 and return JSend success with data', async () => {
    const res = await request(app).get('/about');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'success');
    expect(res.body).toHaveProperty('data');
    expect(res.body.data).toHaveProperty('nombreCompleto');
    expect(res.body.data).toHaveProperty('cedula');
    expect(res.body.data).toHaveProperty('seccion');
  });
});
