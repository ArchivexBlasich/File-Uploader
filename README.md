# File Uploader

![DB_diagram](./File_Uploader.drawio.png)

## Live Demo
[View the live application here](https://file-uploader-eh6l.onrender.com/)

**Note:** This project is hosted on Render's free tier and may experience cold starts.

---

## What I Learned and Practiced

This project was built as part of The Odin Project's NodeJS course. It's a full-stack file storage application inspired by Google Drive, where users can organize their files in folders and upload them to cloud storage.

### Session-Based Authentication
- Implemented **Passport.js** with the local strategy for user authentication
- Used **Prisma Session Store** to persist sessions directly in PostgreSQL
- Learned how to properly serialize/deserialize users and protect routes with middleware

### File Upload and Cloud Storage
- Integrated **Multer** middleware to handle multipart/form-data file uploads
- Stored files temporarily in the filesystem before uploading to **Supabase Storage**
- Generated signed URLs for secure file access
- Implemented file validation (type and size restrictions)

### Database Design with Prisma
- Designed a relational schema with **Users**, **Folders**, and **Files**
- Implemented a self-referential relationship for nested folder hierarchies
- Used cascading deletes to maintain referential integrity
- Practiced writing migrations and managing database changes

### Server-Side Rendering
- Built dynamic views with **EJS** templates
- Passed data from controllers to views for rendering folder structures and file lists
- Handled form submissions and validation errors with user feedback

### Input Validation
- Used **Valibot** for schema-based validation of user inputs
- Implemented validation middleware for folder names and user credentials
- Learned to provide meaningful error messages to users

### RESTful Routing
- Organized routes for authentication, folders, and files
- Implemented full CRUD operations for folders (Create, Read, Update, Delete)
- Used `method-override` to handle PUT/DELETE requests from HTML forms

### Error Handling
- Implemented centralized error handling middleware
- Handled database constraint violations (like duplicate emails)
- Managed asynchronous operations with proper error propagation

---

## Tech Stack

- **Runtime:** Bun
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** Passport.js (Local Strategy)
- **File Upload:** Multer
- **Cloud Storage:** Supabase Storage
- **View Engine:** EJS
- **Validation:** Valibot
- **Session Store:** Prisma Session Store

---

## How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/your-username/file-uploader.git
```

### 2. Install dependencies
```bash
bun install
```

### 3. Set up environment variables
Create a `.env` file in the root directory:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/file_uploader
COOKIE_SECRET=your_session_secret
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
```

### 4. Run database migrations
```bash
bun run populate
```

### 5. Start the development server
```bash
bun run dev
```

### 6. Build for production
```bash
bun run build
```

### 7. Start production server
```bash
bun run start
```

The application will be running at: http://localhost:8080

---

This project was created using `bun init` in bun v1.3.0. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.