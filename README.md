# Book Space - AWU Exam Project

## About The Project

Book Space is a digital platform where users can discover books, track their reading, and share reading experiences through reviews.

This project was built, with focus on:

- full-stack route-driven architecture
- secure authentication and session handling
- MongoDB data modeling with Mongoose
- clean and responsive UI implementation

Design inspiration comes from the provided Figma file.

Design credit: Aleksandra Ciesla and Diana Boiko.

## Tech Stack

- React Router 7
- React + TypeScript
- MongoDB Atlas
- Mongoose
- Tailwind CSS
- remix-auth + remix-auth-form
- Vite

Why this stack:

- React Router 7 gives a strong full-stack pattern with loaders and actions.
- MongoDB + Mongoose support flexible schema design and relationships.
- Tailwind keeps UI work fast and consistent.
- TypeScript improves maintainability and reduces runtime errors.

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Create a .env file and define your values:

```bash
MONGODB_URI=your_mongodb_atlas_connection_string
SESSION_SECRET=your_session_secret
```

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Start production server

```bash
npm run start
```

### 6. Type checking

```bash
npm run typecheck
```

## Requirement Coverage (MoSCoW)

### Must Have

- [x] Database schema design (Users, Books, Reviews)
- [x] Authentication (register, login, logout)
- [x] Secure password handling and sessions
- [x] Search and filtering for books
- [x] Save books to personal collection
- [x] Book details page (description, author, recommendations)
- [x] Create and read reviews

Implementation notes:

- Users can save and unsave books.
- Users can post reviews and see other users' reviews.
- Book details include related books by author/genre.

## Extra Features Beyond Core Requirements

- [x] Review likes (thumbs up)
- [x] Review ownership controls (delete own review)
- [x] Pending smoother UX with fetcher forms
- [x] Under-construction placeholder pages for future modules

## Git History And Workflow Documentation

### Branch strategy

- Main branch: stable integration branch
- Feature branches: one branch per feature/fix
- Merge strategy: merge into feutures branches into main when I believe they are finished

### Commit style

- Small, focused commits
- Meaningful messages describing intent
- Separate commits for refactor, feature, and bugfix work

## Future Work

- Reading goals and statistics are not complete yet.
- Community chat is currently under construction.
- Advanced recommendation system
- Automated tests (Vitest/Playwright) can be expanded.

## Deployment

- Live URL: add deployed URL here
- Platform: Render (or alternative)

## Test Users

Add credentials used by examiners:

1. User A

- Email: your_test_email_1
- Password: your_test_password_1

2. User B

- Email: your_test_email_2
- Password: your_test_password_2
