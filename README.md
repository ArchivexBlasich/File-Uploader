# DB Diagram

![DB_diagram](./File_Uploader.drawio.png)

## Installation

Install dependencies:
```bash
bun install
```

Set up environment variables in `.env`:
```bash
DB_URL=postgresql://username:password@localhost:5432/members_only
COOKIE_SECRET=your_session_secret
MEMBER_CODE=your_membership_code
ADMIN_PASS=your_admin_password
```

Populate the database:
```bash
bun run populate
```

## Development

Run in development mode with auto-reload:
```bash
bun run dev
```

Build for production:
```bash
bun run build
```

Start production server:
```bash
bun run start
```

This project was created using `bun init` in bun v1.3.0. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.