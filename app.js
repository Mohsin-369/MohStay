require("dotenv").config();
console.log("MONGO_URL:", process.env.MONGO_URL);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const paassport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js"); //for listing file in routes folder
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const bookingRouter = require("./routes/booking.js");

const dbUrl = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 60 * 60, //interval between session updates in seconds
});

store.on("error", () => {
  console.log("Error In Mongo Session Store");
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
  },
};

//session configuration
app.use(session(sessionOptions));
app.use(flash());

//passport configuration
app.use(paassport.initialize()); //initialize passport
app.use(paassport.session()); //use passport session means it will use session to store user info
paassport.use(new LocalStrategy(User.authenticate())); //its for authentication using username and password, it will use the authenticate method provided by passport-local-mongoose

paassport.serializeUser(User.serializeUser()); //serialize user means how to store user in session, it will use the serializeUser method provided by passport-local-mongoose
paassport.deserializeUser(User.deserializeUser());

//local variables for flash messages and current user
app.use((req, res, next) => {
  res.locals.success = req.flash("success"); //save success msg in locals
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user; //save current user in locals
  next();
});

// //Demo user for passport testing
// app.get("/demouser", async (req, res) => {
//   let fakeUser = new User({
//     username: "demouser",
//     email: "demoemail.com",
//   });
//   let registeredUser = await User.register(fakeUser, "demopassword");
//   res.send(registeredUser);
// });

//Router
//Listings are in new folder
app.use("/listings", listingRouter);

//Reviews
app.use("/listings/:id/reviews", reviewRouter);

//User
app.use("/", userRouter);

app.get("/", (req, res) => {
  res.redirect("/listings");
});

//Bookings
app.use("/listings/:id/bookings", bookingRouter);

//404 error handler
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});
//error handler middleware(express error class in utlis)
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("listings/error.ejs", { message });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
