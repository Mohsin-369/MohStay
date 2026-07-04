# 🏡 MohStay — Premium Homestay Booking Platform

[![Node.js](https://img.shields.io/badge/Node.js-v24.13-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-v9.2-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mapbox](https://img.shields.io/badge/Mapbox-SDK-000000?style=for-the-badge&logo=mapbox&logoColor=white)](https://www.mapbox.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Integration-F5A623?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com/)

Welcome to **MohStay**, a full-featured, secure, and modern travel accommodation web application similar to Airbnb. Built from the ground up using the **MVC (Model-View-Controller)** architecture, MohStay enables users to discover, list, book, and review homestays around the globe with seamless map visualization and media uploads.

---

## ✨ Features at a Glance

*   🔑 **Secure Auth**: Complete signup, login, and authorization flow using Passport.js and local hashing.
*   🗺️ **Interactive Maps**: Real-time listing geocoding and visual exploration via Mapbox SDK.
*   📸 **Image Hosting**: Direct multipart file uploads for listing images managed via Cloudinary & Multer.
*   💬 **Reviews & Ratings**: Five-star rating system with user reviews linked directly to listings.
*   🔒 **Permission Protection**: Role-based access control checking who owns a listing/review before modifications.
*   ⚡ **Robust Validation & Alerts**: Bulletproof request validation with Joi schemas and responsive user notices via Connect-Flash.

---

## 🛠️ Technology Stack & Project Structure

The project follows a standard modern Node.js pattern, split into core layers:

```mermaid
graph TD
    User([Client/Browser]) <--> |HTTP Requests / EJS Templates| Express[Express Server]
    Express <--> |Routing| Routes[Routes Layer]
    Routes <--> |Validation & Auth| Middleware[Middleware Layer]
    Middleware <--> |Business Logic| Controllers[Controllers Layer]
    Controllers <--> |Mongoose Models| DB[(MongoDB Cloud / Local)]
```

### Stack Breakdown

| Module | Technology | Purpose | Location |
| :--- | :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Bootstrap 5, EJS | Clean, responsive structure and dynamic layout rendering. | `views/`, `public/` |
| **Server Engine** | Node.js, Express.js | Core runtime, request dispatching, and RESTful routing. | `app.js`, `routes/`, `controllers/` |
| **Database ODM** | MongoDB, Mongoose | Schema-enforced NoSQL storage for Users, Listings, Bookings & Reviews. | `models/` |
| **File Handling** | Multer, Cloudinary | Seamless processing and storage for uploaded listing images. | `cloudConfig.js` |
| **Mapping Engine** | Mapbox SDK | Geocodes search addresses and renders interactive maps. | `public/js/map.js` |
| **Authentication** | Passport.js, Session | Session cookie-based tracking and password encryption. | `middleware.js` |

---

## 📂 Directory Layout

```bash
MohStay/
├── app.js                 # Main server entry & config
├── cloudConfig.js         # Cloudinary configuration
├── schema.js              # Joi request validation schemas
├── middleware.js          # Auth, ownership, and formatting middleware
├── models/                # MongoDB Mongoose Schemas (Listing, Review, User, Booking)
├── controllers/           # MVC Controllers (Listing, Booking, Reviews, User logic)
├── routes/                # RESTful API endpoint definitions
├── public/                # Static assets (Custom CSS, Frontend Javascript, Assets)
└── views/                 # EJS templates & layouts
```

---

## 🌊 Request Lifecycle Flow

Understanding how a user action propagates through **MohStay**:

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Browser
    participant R as Router (routes/listing.js)
    participant M as Middleware (middleware.js)
    participant C as Controller (controllers/listing.js)
    participant DB as MongoDB (models/listing.js)
    
    User->>R: Click "Submit Review" / POST /listings/:id/reviews
    R->>M: isLoggedIn & validateReview Checks
    alt Validation / Auth Fails
        M-->>User: Render Flash Error & Redirect
    else Validation & Auth Pass
        M->>C: Pass Sanitized Request Context
        C->>DB: Save Review & Update Listing Refs
        DB-->>C: Return Success Status
        C-->>User: Flash Success Message & Redirect back to show page
    end
```

---

## 🚀 Getting Started

To run **MohStay** locally on your machine, follow these steps:

### Prerequisites

*   **Node.js** (v20+ recommended)
*   **MongoDB** (running locally or a MongoDB Atlas URI)
*   **Cloudinary** account (for image uploads)
*   **Mapbox** public access token (for mapping)

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Mohsin-369/MajorProject.git
    cd MajorProject
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and configure the following variables:
    ```env
    CLOUD_NAME=your_cloudinary_cloud_name
    CLOUD_API_KEY=your_cloudinary_api_key
    CLOUD_API_SECRET=your_cloudinary_api_secret
    MAP_TOKEN=your_mapbox_public_token
    ATLASDB_URL=your_mongodb_atlas_connection_string
    SECRET=your_session_secret_key
    ```

4.  **Seed the Database (Optional):**
    If you have initial listing data in the `init` directory, run the seed script:
    ```bash
    node init/index.js
    ```

5.  **Start the Server:**
    ```bash
    npm start
    ```
    Or run in development mode with nodemon:
    ```bash
    npm run dev
    ```
    Your server should now be running at `http://localhost:8080` (or the configured port).

---

## 🔒 Security Best Practices Implemented

*   **Authentication & Hashing:** Passport-Local-Mongoose automatically salts and hashes user passwords utilizing PBKDF2.
*   **Input Sanitization:** Express request bodies are validated strictly via Joi models before touching controller logic to prevent injection.
*   **Authorization Layers:** Middleware prevents non-owners from editing, updating, or deleting listing details or reviews.
*   **Session Management:** Secure cookies store session identifiers linked to a robust server-side Mongo store via `connect-mongo`.
