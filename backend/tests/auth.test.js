// backend/tests/auth.test.js
process.env.JWT_SECRET = 'test_secret';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

const buildReq = (token) => ({
  header: (name) => (name === 'x-auth-token' ? token : undefined),
});

const buildRes = () => {
  const res = { statusCode: null, body: null };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (body) => {
    res.body = body;
    return res;
  };
  return res;
};

test('rejects a request without token', () => {
  const res = buildRes();
  let called = false;
  auth(buildReq(undefined), res, () => {
    called = true;
  });
  assert.equal(res.statusCode, 401);
  assert.equal(called, false);
});

test('rejects an invalid token', () => {
  const res = buildRes();
  let called = false;
  auth(buildReq('invalid'), res, () => {
    called = true;
  });
  assert.equal(res.statusCode, 401);
  assert.equal(called, false);
});

test('accepts a valid token and sets req.user', () => {
  const token = jwt.sign({ user: { id: 'abc123' } }, process.env.JWT_SECRET);
  const req = buildReq(token);
  const res = buildRes();
  let called = false;
  auth(req, res, () => {
    called = true;
  });
  assert.equal(called, true);
  assert.equal(req.user.id, 'abc123');
});