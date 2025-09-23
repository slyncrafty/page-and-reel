# page & reel

## Introduction

page & reel is a full-stack web application built with Node.js, Express, and EJS templates. It implements user authentication using Passport.js (local strategy) and manages data with MongoDB via Mongoose. Image uploads are handled with Multer and stored on Cloudinary. The app allows public browsing of book and movie reviews, while authenticated users can create, edit, like, and comment on posts. The user interface is designed with Bootstrap.

![App Screenshot](https://github.com/slyncrafty/laughing-giggle/blob/main/img/pg-screenshot.png)

![App Demo](https://github.com/slyncrafty/laughing-giggle/blob/main/img/pg-demo.gif)

## Tech Stack

- **Server**: Node.js, Express
- **Views**: EJS templates
- **Auth**: Passport.js (local strategy), express-session
- **Database**: MongoDB with Mongoose
- **Uploads**: Multer (local handling) + Cloudinary (image storage)
- **UI**: Bootstrap 5.3, Font Awesome 5
- **Other**: Method-override, dotenv

## Features

- **Auth**: Sign up, log in, log out.
- **Create post**: Dedicated page to add a review (image optional)
- **Edit and Delete post**: Authors can update their title, content, and image
- **Delete post**: Authors can remove their posts
- **Comments**: Add, like, and (if author or post owner) delete comments
- **Likes**: Increment likes on posts and comments
- **Responsive UI**: Bootstrap layout, mobile-friendly navbar and cards

## How It’s Made

- **Express + EJS**: Server-rendered pages with partials for header/footer and page templates in `views/`.
- **Auth flow**: Passport local strategy stores sessions; protected routes use `ensureAuth` middleware.
- **Storage**: Images uploaded via Multer and stored on Cloudinary; stored IDs/URLs live on the `Post` model.
- **Access control**: Edit/Delete routes verify the logged-in user owns the resource.
- **Progressive access**: Reviews are public; creating/editing/liking/commenting require login.
- **Styling**: Bootstrap 5 components (navbar, cards, grid, forms) and Font Awesome icons.

## Project Structure

```
binary-upload-boom/
  config/
    database.js
    passport.js
  controllers/
    auth.js
    comments.js
    home.js
    posts.js
  middleware/
    auth.js
      cloudinary.js
      multer.js
  models/
    Comments.js
    Post.js
    User.js
  public/
    css/style.css
    imgs/
  routes/
    main.js
    posts.js
    comments.js
  views/
    partials/
      header.ejs
      footer.ejs
    index.ejs
    login.ejs
    signup.ejs
    profile.ejs
    reviews.ejs
    post.ejs
    CreatePost.ejs
    editPost.ejs
  server.js
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

---

### 2) Add `.env` file with

- Create a `.env` file in config folder and add the following as `KEY=VALUE`
  - PORT = 2121 (can be any port example: 3000)
  - DB_STRING = `your database URI`
  - CLOUD_NAME = `your cloudinary cloud name`
  - API_KEY = `your cloudinary api key`
  - API_SECRET = `your cloudinary api secret`

---

### 3) Run

```bash
npm start
```

Open the printed URL in your browser.

## Lessons Learned

- Keep Bootstrap versioning consistent (CSS/JS) to ensure components like navbar collapse work.
- Show conditional navbar items using the user object passed to templates.
- Design public-first: let users browse content without forcing auth, require login for interactions.

## Optimization / Next Steps

- Rate-limit likes to one per user per item
- Add filtering/search
- Pagination or infinite scroll on reviews page
- Image transformations via Cloudinary (thumbnails, eager transforms)
- Server-side validation and better error messaging on forms

## Examples

- **Portfolio:** https://slyncrafty.github.io/
