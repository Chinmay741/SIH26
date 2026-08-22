const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const { pool } = require('../src/db');
const app = require('../src/app');
const http = require('http');

let server;
let baseUrl;

async function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const headers = {
      'Content-Type': 'application/json'
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(url, {
      method,
      headers
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (e) {
          json = data;
        }
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: json
        });
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- Running Authentication & Authorization Integration Tests ---\n');

  server = http.createServer(app);
  await new Promise(resolve => server.listen(0, resolve));
  const port = server.address().port;
  baseUrl = `http://127.0.0.1:${port}`;

  await pool.query("DELETE FROM users WHERE email LIKE '%@test.com'");

  let adminToken = null;
  let villageHeadToken = null;

  try {
    // 1. Register a VILLAGE_HEAD
    console.log('1. Registering VILLAGE_HEAD...');
    const res1 = await request('POST', '/api/auth/register', {
      name: 'Ramesh Patel',
      email: 'ramesh.head@test.com',
      password: 'Password123!',
      role: 'VILLAGE_HEAD'
    });
    if (res1.status !== 201 || res1.body?.data?.user?.role !== 'VILLAGE_HEAD') {
      throw new Error(`Test 1 Failed: ${JSON.stringify(res1.body)}`);
    }
    console.log('   ✓ VILLAGE_HEAD registered (201 Created)');

    // 2. Register an AUDITOR
    console.log('2. Registering AUDITOR...');
    const res2 = await request('POST', '/api/auth/register', {
      name: 'Priya Sharma',
      email: 'priya.auditor@test.com',
      password: 'Password123!',
      role: 'AUDITOR'
    });
    if (res2.status !== 201 || res2.body?.data?.user?.role !== 'AUDITOR') {
      throw new Error(`Test 2 Failed: ${JSON.stringify(res2.body)}`);
    }
    console.log('   ✓ AUDITOR registered (201 Created)');

    // 3. Register a GOVERNMENT_EMPLOYEE
    console.log('3. Registering GOVERNMENT_EMPLOYEE...');
    const res3 = await request('POST', '/api/auth/register', {
      name: 'Anil Kumar',
      email: 'anil.govt@test.com',
      password: 'Password123!',
      role: 'GOVERNMENT_EMPLOYEE'
    });
    if (res3.status !== 201 || res3.body?.data?.user?.role !== 'GOVERNMENT_EMPLOYEE') {
      throw new Error(`Test 3 Failed: ${JSON.stringify(res3.body)}`);
    }
    console.log('   ✓ GOVERNMENT_EMPLOYEE registered (201 Created)');

    // 4. Register an ADMIN
    console.log('4. Registering ADMIN...');
    const res4 = await request('POST', '/api/auth/register', {
      name: 'System Admin',
      email: 'admin@test.com',
      password: 'AdminPassword123!',
      role: 'ADMIN'
    });
    if (res4.status !== 201 || res4.body?.data?.user?.role !== 'ADMIN') {
      throw new Error(`Test 4 Failed: ${JSON.stringify(res4.body)}`);
    }
    console.log('   ✓ ADMIN registered (201 Created)');

    // 5. Attempt duplicate registration
    console.log('5. Attempting duplicate registration with same email...');
    const res5 = await request('POST', '/api/auth/register', {
      name: 'Duplicate Admin',
      email: 'admin@test.com',
      password: 'AnotherPassword123!',
      role: 'ADMIN'
    });
    if (res5.status !== 409) {
      throw new Error(`Test 5 Failed: Expected 409 but got ${res5.status}`);
    }
    console.log('   ✓ Duplicate email rejected (409 Conflict)');

    // 5b. Attempt registration with disallowed role (FARMER)
    console.log('5b. Attempting registration with disallowed role (FARMER)...');
    const res5b = await request('POST', '/api/auth/register', {
      name: 'Farmer User',
      email: 'farmer@test.com',
      password: 'Password123!',
      role: 'FARMER'
    });
    if (res5b.status !== 400) {
      throw new Error(`Test 5b Failed: Expected 400 but got ${res5b.status}`);
    }
    console.log('   ✓ Disallowed role FARMER rejected (400 Bad Request)');

    // 6. Login with valid credentials
    console.log('6. Logging in with valid credentials...');
    const res6Admin = await request('POST', '/api/auth/login', {
      email: 'admin@test.com',
      password: 'AdminPassword123!'
    });
    if (res6Admin.status !== 200 || !res6Admin.body?.data?.token) {
      throw new Error(`Test 6 Admin Login Failed: ${JSON.stringify(res6Admin.body)}`);
    }
    adminToken = res6Admin.body.data.token;

    const res6Village = await request('POST', '/api/auth/login', {
      email: 'ramesh.head@test.com',
      password: 'Password123!'
    });
    if (res6Village.status !== 200 || !res6Village.body?.data?.token) {
      throw new Error(`Test 6 Village Head Login Failed: ${JSON.stringify(res6Village.body)}`);
    }
    villageHeadToken = res6Village.body.data.token;
    console.log('   ✓ Login successful, JWT token issued (200 OK)');

    // 7. Login with incorrect password
    console.log('7. Logging in with incorrect password...');
    const res7 = await request('POST', '/api/auth/login', {
      email: 'admin@test.com',
      password: 'WrongPassword999!'
    });
    if (res7.status !== 401) {
      throw new Error(`Test 7 Failed: Expected 401 but got ${res7.status}`);
    }
    console.log('   ✓ Incorrect credentials rejected (401 Unauthorized)');

    // 8. Access /api/auth/me with valid JWT
    console.log('8. Accessing /api/auth/me with valid JWT...');
    const res8 = await request('GET', '/api/auth/me', null, villageHeadToken);
    if (res8.status !== 200 || res8.body?.data?.user?.email !== 'ramesh.head@test.com') {
      throw new Error(`Test 8 Failed: ${JSON.stringify(res8.body)}`);
    }
    console.log('   ✓ Profile retrieved successfully for authenticated user (200 OK)');

    // 9. Access /api/auth/me without JWT
    console.log('9. Accessing /api/auth/me without JWT...');
    const res9 = await request('GET', '/api/auth/me');
    if (res9.status !== 401) {
      throw new Error(`Test 9 Failed: Expected 401 but got ${res9.status}`);
    }
    console.log('   ✓ Missing token rejected (401 Unauthorized)');

    // 10. Access /api/auth/admin-test as ADMIN
    console.log('10. Accessing /api/auth/admin-test as ADMIN...');
    const res10 = await request('GET', '/api/auth/admin-test', null, adminToken);
    if (res10.status !== 200) {
      throw new Error(`Test 10 Failed: Expected 200 but got ${res10.status}`);
    }
    console.log('   ✓ ADMIN role permitted access (200 OK)');

    // 11. Access /api/auth/admin-test as non-ADMIN
    console.log('11. Accessing /api/auth/admin-test as non-ADMIN (VILLAGE_HEAD)...');
    const res11 = await request('GET', '/api/auth/admin-test', null, villageHeadToken);
    if (res11.status !== 403) {
      throw new Error(`Test 11 Failed: Expected 403 but got ${res11.status}`);
    }
    console.log('   ✓ Non-admin forbidden from admin route (403 Forbidden)');

    // 12. Verify password_hash is never exposed
    console.log('12. Checking that password_hash is never returned in any response...');
    const allResponses = [res1, res2, res3, res4, res6Admin, res6Village, res8, res10];
    for (const res of allResponses) {
      const serialized = JSON.stringify(res.body);
      if (serialized.includes('password_hash') || serialized.includes('Password123') || serialized.includes('AdminPassword123')) {
        throw new Error(`Test 12 Failed: Leaked sensitive data in ${serialized}`);
      }
    }
    console.log('   ✓ Confirmed: password and password_hash are completely excluded from all payloads');

    console.log('\n========================================');
    console.log('ALL AUTHENTICATION & AUTHORIZATION TESTS PASSED');
    console.log('========================================\n');
  } finally {
    await pool.query("DELETE FROM users WHERE email LIKE '%@test.com'");
    await pool.end();
    if (server) {
      await new Promise(resolve => server.close(resolve));
    }
  }
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
