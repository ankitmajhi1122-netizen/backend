const http = require('http');

const request = (method, path, body = null, token = null) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, data });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
};

async function runTests() {
  try {
    console.log('--- Testing EMS API ---\n');

    // 1. Health check
    console.log('1. Health Check');
    let res = await request('GET', '/');
    console.log(res.data);
    
    // 2. Register User
    console.log('\n2. Register User');
    res = await request('POST', '/api/auth/register', {
      name: 'Test Admin',
      email: `admin${Date.now()}@example.com`,
      password: 'password123',
      role: 'admin'
    });
    console.log('Status:', res.status);
    let token = res.data.data ? res.data.data.token : null;
    
    if (!token && res.data.message === 'User already exists') {
        const loginRes = await request('POST', '/api/auth/login', {
            email: 'admin@example.com',
            password: 'password123'
        });
        token = loginRes.data.data.token;
    }

    // 3. Create Department
    console.log('\n3. Create Department');
    res = await request('POST', '/api/departments', {
      name: 'Engineering',
      description: 'Software output'
    }, token);
    console.log('Status:', res.status, res.data);
    const depId = res.data.data.id;

    // 4. Create Employee
    console.log('\n4. Create Employee');
    res = await request('POST', '/api/employees', {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      department_id: depId,
      position: 'Developer',
      salary: 75000,
      hire_date: '2026-01-01'
    }, token);
    console.log('Status:', res.status, res.data);
    const empId = res.data.data.id;

    // 5. Mark Attendance
    console.log('\n5. Mark Attendance');
    res = await request('POST', '/api/attendance', {
      employee_id: empId,
      date: '2026-03-17',
      status: 'Present'
    }, token);
    console.log('Status:', res.status, res.data);

    // 6. Get Attendance by Employee
    console.log('\n6. Get Attendance by Employee');
    res = await request('GET', `/api/attendance/employee/${empId}`, null, token);
    console.log('Status:', res.status, res.data);

    console.log('\n--- All tests completed successfully! ---');

  } catch (err) {
    console.error('Test failed:', err.message);
  }
}

runTests();
