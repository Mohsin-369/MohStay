# 🚀 Full-Stack Web Development Roadmap: MajorProject

Welcome to your project summary! This document breaks down everything you've learned and used while building the **MajorProject**. 🎓

---

## 🏗️ Phase 1: Frontend Foundations

_The look and feel of your application._

| Topic                 | 💡 What it is                              | 📍 Where it's used in your project                                               |
| :-------------------- | :----------------------------------------- | :------------------------------------------------------------------------------- |
| **HTML5**             | The structure of your web pages.           | Every file in `views/` (e.g., `boilerplate.ejs`, `index.ejs`).                   |
| **CSS3**              | Styling, colors, and layout.               | `public/css/style.css` for custom touches.                                       |
| **Bootstrap 5**       | A CSS framework for responsive design.     | Used in `views/layouts/boilerplate.ejs` and for grids/buttons everywhere.        |
| **EJS (Embedded JS)** | Templates that allow dynamic HTML content. | All files in the `views/` folder.                                                |
| **EJS Mate**          | Allows layout/boilerplate reuse.           | `views/layouts/boilerplate.ejs` used by `<%- layout("/layouts/boilerplate") %>`. |

---

## ⚙️ Phase 2: Backend Development (Node.js & Express)

_The brain of your application._

- **Node.js**: The runtime environment that runs JavaScript on the server.
- **Express.js**: The web framework for handling routes and requests.
  - 📍 **Where?** `app.js` is the main entry point where the server is initialized.
- **RESTful Architecture**: Organizing routes based on standard CRUD (Create, Read, Update, Delete) patterns.
  - 📍 **Where?** Found in `routes/listing.js` and `routes/review.js`.
- **MVC Pattern**: Model-View-Controller architecture to separate logic.
  - 📍 **Where?** The project is split into `models/`, `views/`, and `controllers/`.

---

## 🗄️ Phase 3: Database & Data Modeling (MongoDB)

_Where your data lives._

- **MongoDB**: A NoSQL database used to store listing and review information.
- **Mongoose**: An ODM (Object Data Modeling) library for MongoDB.
  - 📍 **Where?** `models/listing.js`, `models/review.js`, and `models/user.js`.
- **Schema Design**: Defining how data looks (Types, Required fields, Default values).
  - 📍 **Where?** All files in the `models/` directory.

---

## 🛡️ Phase 4: Security & Authentication

_Protecting your users and data._

- **Passport.js**: The middleware used for authentication (Login/Signup).
  - 📍 **Where?** Configured in `app.js` and used in `routes/user.js`.
- **Passport Local Mongoose**: Simplifies hashing and salting passwords.
  - 📍 **Where?** Included in `models/user.js`.
- **Sessions & Cookies**: Keeping users logged in as they browse.
  - 📍 **Where?** Managed via `express-session` in `app.js`.
- **Authorization**: Restricting specific actions (like editing) to the owner.
  - 📍 **Where?** `middleware.js` (e.g., `isOwner` and `isReviewAuthor`).

---

## ☁️ Phase 5: Advanced Cloud Features

_Making your app "Real-World" ready._

- **Cloudinary**: For hosting and transforming images uploaded by users.
  - 📍 **Where?** `cloudConfig.js` and `controllers/listings.js`.
- **Multer**: Middleware for handling `multipart/form-data` (file uploads).
  - 📍 **Where?** Used in `routes/listing.js` to process image inputs.
- **Mapbox API**: For geocoding addresses and displaying interactive maps.
  - 📍 **Where?** `public/js/map.js` and in the listing show page.

---

## 🛠️ Phase 6: Utility & Error Handling

_Making the code robust._

- **Joi Validation**: Schema-based validation for incoming requests.
  - 📍 **Where?** `schema.js` and applied as middleware in `listing`/`review` routes.
- **wrapAsync**: A utility to catch errors in asynchronous functions.
  - 📍 **Where?** `utils/wrapAsync.js` used in all controller functions.
- **Connect-Flash**: Displays success or error messages to the user.
  - 📍 **Where?** `app.js` and shown in `views/includes/flash.ejs`.

---

## 🌐 Phase 7: Deployment Readiness

_Preparing for the world._

- **Dotenv**: Managing environment variables (API Keys, DB Secrets).
  - 📍 **Where?** `.env` file and `require("dotenv").config()` in `app.js`.
- **Connect-Mongo**: Storing session data in MongoDB instead of local memory.
  - 📍 **Where?** Configured in `app.js`.

---

## 📸 Summary of the Flow

1. **User** makes a request (e.g., Click "New Listing").
2. **Router** (`routes/listing.js`) catches the request.
3. **Middleware** (`isLoggedIn`) checks permissions.
4. **Controller** (`controllers/listings.js`) processes the logic.
5. **Model** (`models/listing.js`) talks to the **Database**.
6. **View** (`views/listings/new.ejs`) is rendered and sent back to the User.

---

