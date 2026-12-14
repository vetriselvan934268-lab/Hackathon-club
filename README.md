# Hackathon Club Management Platform

A professional, production-quality web application for managing a college Hackathon Club. Built with React.js, Vite, Node.js, Express, and MySQL.

## Features

- **Role-Based Access Control**: Owner (Super Admin) and Team Member roles
- **Authentication**: JWT-based secure authentication with bcrypt password hashing
- **Member Management**: Add, edit, deactivate members with invitation emails
- **Project Management**: Create, edit, delete projects with image uploads
- **Event Management**: Create and manage hackathon events
- **Announcements**: Publish club announcements with notifications
- **Email Center**: Send emails via Brevo API, manage email requests
- **Contact Management**: Contact form with owner response tracking
- **Dashboard**: Real-time statistics with Chart.js visualizations
- **Responsive Design**: Premium dark theme with glassmorphism

## Technology Stack

### Frontend
- HTML5, CSS3, JavaScript
- React.js with Vite
- Framer Motion (animations)
- Lucide React (icons)
- Chart.js (data visualization)
- React Router DOM
- Axios (HTTP client)
- React Hot Toast (notifications)

### Backend
- Node.js with Express.js
- MySQL with mysql2
- JWT authentication
- bcrypt password hashing
- Multer (file uploads)
- Brevo Email API
- Nodemailer (SMTP)

## Folder Structure

```
HACKATHON-CLUB/
├── frontend/                 # React frontend (Vite)
├── backend/                  # Node.js/Express backend
├── database/                 # MySQL schema
├── docs/                     # API documentation
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

## Installation Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd HACKATHON-CLUB
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials and Brevo API key.

### 3. Database Setup
```bash
# Log into MySQL
mysql -u root -p

# Create the database
source database/hackathon_club.sql
```

### 4. Frontend Setup
```bash
cd frontend
npm install
```

### 5. Run the Application

**Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Frontend:**
```bash
cd frontend
npm run dev
```
Client runs on `http://localhost:5173`

## Default Owner Account

The initial owner account must be created via the `/api/auth/register-owner` endpoint:
```
POST /api/auth/register-owner
Body: { "name": "Owner Name", "email": "owner@college.edu", "password": "securepassword" }
```

The owner email is configured via the `OWNER_EMAIL` environment variable.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Backend server port | No |
| CLIENT_URL | Frontend URL for CORS | No |
| DB_HOST | MySQL host | No |
| DB_PORT | MySQL port | No |
| DB_USER | MySQL username | Yes |
| DB_PASSWORD | MySQL password | Yes |
| DB_NAME | Database name | No |
| JWT_SECRET | Secret key for JWT tokens | Yes |
| JWT_EXPIRE | Token expiration time | No |
| BREVO_API_KEY | Brevo API key | Yes (for email) |
| BREVO_SENDER_EMAIL | Sender email address | Yes (for email) |
| BREVO_SENDER_NAME | Sender name | No |
| OWNER_EMAIL | Initial owner email | Yes |

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT authentication with expiration
- Role-based access control (Owner vs Member)
- Parameterized SQL queries (SQL injection prevention)
- Input validation on all endpoints
- Rate limiting on API routes
- CORS configuration
- File upload validation (type and size)
- Secure environment variable management
- Activity logging for audit trail

## Deployment

### Backend (Node.js)
1. Set `NODE_ENV=production`
2. Configure production database credentials
3. Set secure JWT_SECRET
4. Build and start: `npm start`

### Frontend (Vite)
1. Build: `npm run build`
2. Deploy `dist/` folder to your hosting provider
3. Update `CLIENT_URL` in backend `.env`

### GitHub Pages preview
The frontend is published automatically from the `main` branch using GitHub Actions at
https://vetriselvan934268-lab.github.io/Hackathon-club/.
This static preview does not host the Express API or MySQL database, so data, login, and other backend-dependent features require a separately deployed backend and production database.

## License

MIT License