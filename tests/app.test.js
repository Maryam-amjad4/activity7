const request = require('supertest');
const express = require('express');

// Import your app
const app = express();
app.get('/', (req, res) => res.send('Backend is running successfully!'));

// --- TEST CASES ---

describe('Backend API Tests', () => {
  test('GET / should return success message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Backend is running successfully!');
  });

  test('GET /invalid should return 404', async () => {
    const res = await request(app).get('/invalid');
    expect(res.statusCode).toBe(404);
  });
});
