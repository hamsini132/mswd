# WebX Event Management System – Backend
The WebX Event Management System backend is a secure RESTful API for managing events and users. Built with Node.js, Express, MongoDB, JWT, and Tailwind CSS, it fully supports authentication, role-based access, and event CRUD functionalities.

---

## 🚀 Features
  -JWT + Cookie Authentication: Secure user login/session management, auto token handling.
  -Role-Based Access: Distinguishes between guest and authenticated users.
  -Full Event CRUD: Create, Read, Update, Delete operations for events.
  -Event Search & Filter: Easily find events by name and date.
  -Secure Password Hashing: All credentials are stored safely using bcrypt.
  -CORS Enabled: Accepts frontend requests from http://localhost:3000.

---

## 📦 Installation
 1.Navigate to Project:
 2.text
 3.cd backend
 4.Install Dependencies:
 5.text
 6.npm install


#  Environment:
Create a .env file with:

 1.text
 2.PORT=5001
 3.MONGO_URI=your_mongo_connection_string
 4.JWT_SECRET=your_secret_key
 5.Run Development Server:

text
npm run dev
Server runs at: http://localhost:5001

 # API Documentation
 1.User Routes (/api/user)
 2.Method	Endpoint	Description	Auth Required
 3.POST	/signup	Register new user	No
 4.POST	/login	Login user, set JWT cookie	No
 5.GET	/profile	Get logged-in user profile	Yes
 6.POST	/logout	Logout user (clear cookie)	Yes
 7.Event Routes (/api/events)
 8.Method	Endpoint	Description	Auth Required
 9.GET	/	List all events	No
 10.GET	/search	Search events by name/date	No
 11.GET	/:id	Get event by ID	No
 12.POST	/	Create event	Yes
 13.PUT	/edit?eventId=..	Edit event	Yes
 14.DELETE	/:id	Delete event	Yes
 15.Notification Routes (/api/notifications)
 16.Endpoints are extendable, e.g., send/get notifications with nodemailer.

Example Requests
# Signup

text
POST /api/user/signup
Content-Type: application/json

{
  "username": "john",
  "email": "john@example.com",
  "password": "123456"
}

# Login

text
POST /api/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
Returns: Sets refreshToken cookie.

# Create Event

text
POST /api/events/
Content-Type: application/json
Cookie: refreshToken=your_token

{
  "name": "Tech Conference",
  "date": "2025-09-15",
  "location": "Mumbai",
  "description": "Annual tech meetup"
}
# Middleware
isAuth: Validates JWT in cookies, attaches user to req.user, blocks unauthenticated requests with 401.

Folder Structure
text
backend/
├── controllers/
│   ├── eventController.js
│   ├── userController.js
│   └── notificationController.js
├── middleware/
│   └── isAuth.js
├── models/
│   ├── Event.js
│   ├── User.js
│   └── Notification.js
├── routes/
│   ├── eventRoutes.js
│   ├── notifications.js
│   └── userRoutes.js
├── server.js
├── package.json
└── README.md


 # Dependencies
   1.express
   2.mongoose
   3.cors
   4.dotenv
   5.cookie-parser
   6.bcrypt
   7.jsonwebtoken
   8.nodemon (dev)

 
 # Credits
✨ Built with ❤️ by WebX Learner

