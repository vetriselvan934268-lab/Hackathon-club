# Hackathon Club Management Platform - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### POST /api/auth/login
Authenticate a user and return a JWT token.
**Body:** `{ email, password }`

### POST /api/auth/register-owner
Register the initial owner account (Super Admin).
**Body:** `{ name, email, password }`

### GET /api/auth/me
Get current authenticated user details.
**Headers:** `Authorization: Bearer <token>`

### POST /api/auth/logout
Logout the current user.
**Headers:** `Authorization: Bearer <token>`

### POST /api/auth/activate
Activate a member account using verification token.
**Body:** `{ token }`

### PUT /api/auth/change-password
Change the password of the authenticated user.
**Body:** `{ currentPassword, newPassword }`

---

## Members

### GET /api/members
List all members (with optional search, role, is_active filters).
**Headers:** `Authorization: Bearer <token>`

### POST /api/members (Owner only)
Add a new member and send invitation email.
**Body:** `{ name, email, password, phone, department, year_of_study, role }`

### PUT /api/members/:id (Owner only)
Update member details.
**Body:** `{ name, email, phone, department, year_of_study, role, is_active, is_approved }`

### DELETE /api/members/:id (Owner only)
Delete a member.

### GET /api/members/:id/profile
Get member profile details.

### PUT /api/members/profile
Update own profile.
**Body:** `{ name, phone, department, year_of_study, bio, skills, github_url, linkedin_url, portfolio_url }`

---

## Projects

### GET /api/projects
List all projects (with optional category, is_published, search filters).

### POST /api/projects (Owner only)
Create a new project.
**Body:** `{ title, description, technologies, category, github_url, live_url, is_published }`
**Files:** `image` (multipart/form-data)

### GET /api/projects/:id
Get project details by ID.

### PUT /api/projects/:id (Owner only)
Update a project.

### DELETE /api/projects/:id (Owner only)
Delete a project.

---

## Events

### GET /api/events
List all events (with optional status, search filters).

### POST /api/events (Owner only)
Create a new hackathon event.
**Body:** `{ title, description, event_date, registration_deadline, venue, event_type, registration_link, status }`
**Files:** `banner` (multipart/form-data)

### GET /api/events/:id
Get event details by ID.

### PUT /api/events/:id (Owner only)
Update an event.

### DELETE /api/events/:id (Owner only)
Delete an event.

---

## Announcements

### GET /api/announcements
List all announcements (with optional is_published, search filters).

### POST /api/announcements (Owner only)
Create a new announcement.
**Body:** `{ title, description, content, important_links, image_url, is_pinned, is_published }`
**Files:** `image` (multipart/form-data)

### GET /api/announcements/:id
Get announcement details by ID.

### PUT /api/announcements/:id (Owner only)
Update an announcement.

### DELETE /api/announcements/:id (Owner only)
Delete an announcement.

---

## Email Management

### POST /api/email/send (Owner only)
Send an email via Brevo API.
**Body:** `{ recipient_email, subject, content, html }`

### POST /api/email/request
Submit an email request (members) or view all requests (owner).
**Body:** `{ subject, recipient_email, description, reason, priority }`

### GET /api/email/requests (Owner only)
List all email requests (with optional status, priority filters).

### PUT /api/email/requests/:id (Owner only)
Update email request status.
**Body:** `{ status, owner_reply }`

### GET /api/email/logs (Owner only)
View email delivery logs.

---

## Contact

### POST /api/contact
Submit a contact message.
**Body:** `{ name, email, subject, message }`

### GET /api/contact (Owner only)
List all contact messages (with optional status, search filters).

### GET /api/contact/:id (Owner only)
Get contact message by ID.

### PUT /api/contact/:id (Owner only)
Update contact message status.
**Body:** `{ status, owner_reply }`

### DELETE /api/contact/:id (Owner only)
Delete a contact message.

---

## Notifications

### GET /api/notifications
Get notifications for the authenticated user.

### PUT /api/notifications/:id/read
Mark a notification as read.

### PUT /api/notifications/read-all
Mark all notifications as read.

### GET /api/notifications/unread-count
Get count of unread notifications.

---

## Error Response Format
```json
{
  "success": false,
  "message": "Error description"
}
```

## Success Response Format
```json
{
  "success": true,
  "message": "Success description",
  "data": { ... }
}
```