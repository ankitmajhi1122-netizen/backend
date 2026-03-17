You are a senior Node.js backend developer. I want you to build a clean and scalable backend for an Employee Management System.

Tech stack:

* Node.js
* Express.js
* PostgreSQL (NeonDB)
* pg package for database connection
* JWT for authentication
* bcrypt for password hashing
* dotenv, cors, nodemon

Important rule: users should be able to create an account and login without any email verification. Authentication should be simple JWT based login/register.

Project structure should look like this:

backend/
config/db.js
controllers/authController.js
controllers/employeeController.js
controllers/departmentController.js
controllers/attendanceController.js
routes/authRoutes.js
routes/employeeRoutes.js
routes/departmentRoutes.js
routes/attendanceRoutes.js
middleware/authMiddleware.js
models/userModel.js
models/employeeModel.js
models/departmentModel.js
models/attendanceModel.js
utils/generateToken.js
server.js
.env
package.json

Use MVC architecture and keep the code modular.

Database:
Use PostgreSQL with this NeonDB connection string:

postgresql://neondb_owner:npg_m3AUgFLKhoY1@ep-purple-art-a12c2opd-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

Create a database connection using pg Pool in config/db.js.

Environment variables (.env):

PORT=5000
DATABASE_URL=postgresql://neondb_owner:npg_m3AUgFLKhoY1@ep-purple-art-a12c2opd-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=supersecret

Database tables that must be created if they do not exist:

Users table:
id UUID primary key
name text
email text unique
password text
role text
created_at timestamp default current_timestamp

Departments table:
id UUID primary key
name text
description text
created_at timestamp default current_timestamp

Employees table:
id UUID primary key
name text
email text
phone text
department_id uuid
position text
salary numeric
hire_date date
created_at timestamp default current_timestamp

Attendance table:
id UUID primary key
employee_id uuid
date date
status text
created_at timestamp default current_timestamp

Authentication APIs:

POST /api/auth/register
Users can register with name, email, password and role. Password must be hashed using bcrypt. Return JWT token.

POST /api/auth/login
Users login with email and password. Verify password using bcrypt and return JWT token.

Create an auth middleware that verifies JWT from Authorization header using Bearer token format.

Employee APIs:

POST /api/employees
Create employee

GET /api/employees
Get all employees with department info

GET /api/employees/:id
Get single employee

PUT /api/employees/:id
Update employee

DELETE /api/employees/:id
Delete employee

Department APIs:

POST /api/departments
Create department

GET /api/departments
Get all departments

PUT /api/departments/:id
Update department

DELETE /api/departments/:id
Delete department

Attendance APIs:

POST /api/attendance
Mark attendance

GET /api/attendance
Get all attendance records

GET /api/attendance/employee/:id
Get attendance for a specific employee

server.js should:

* load environment variables
* connect to database
* setup express
* enable cors
* use JSON middleware
* register all routes
* run server on port 5000

Use async/await and proper error handling.

All API responses should follow this format:

Success:
{
success: true,
data: {}
}

Error:
{
success: false,
message: "error message"
}

Finally make sure the backend runs using:

npm install
npm run dev

The code should be production style, modular, and easy to scale.
