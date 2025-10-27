
if(process.env.NODE_ENV != "production"){
   require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const { config } = require('dotenv');


//basic API - 2nd step
    app.get("/", (req, res) => {
      res.redirect("/home");
    });

//Connect to database - 3rd step -- create main funcn
    async function main(){
      await mongoose.connect(MONGO_URL);
    }

//Main function ko call krne k liy -- 4 step
    main()
        .then (() =>{
           console.log("connected to Db");
        })
        .catch((err) => {
           console.log(err);
     });
    

// set view engine
    app.set("view engine", "ejs" );
    app.set("views", path.join(__dirname, "views"));
    app.use(express.urlencoded({ extended: true }));
    app.use(methodOverride("_method"));
    app.engine("ejs", ejsMate);
    app.use(express.static(path.join(__dirname, "/public")));

//session & cookies
    const sessionOptions = {
        secret: "mysupersecret",
        resave: false,
        saveUnitialized: true,
        cookie: {
            expire : Date.now() + 1000 * 60 * 60 * 24 *7,
            maxAge: 1000 * 60 * 60 * 24 * 7,
            httpOnly: true,
        },
    };

    app.use(session(sessionOptions));
    app.use(flash());

    app.use(passport.initialize());
    app.use(passport.session());

    
    passport.use(new LocalStrategy (User.authenticate()));
    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());

    app.use((req, res, next) => {
        res.locals.success = req.flash("success");
        res.locals.error = req.flash("error");
        res.locals.currentUser = req.user;
        next();
    });
    
    // routes
    app.get("/home", (req, res) => {
      res.render("listings/home");
    });

    app.use("/listings", listingRouter);
    app.use("/", userRouter);
    app.use("/listings/:id/reviews", reviewRouter); 
    app.use(express.urlencoded({ extended: true })); 
    app.use(methodOverride("_method"));
   
//not match  upper routes then create not found
    app.all(/.*/, (req, res, next) => {
      next (new ExpressError(404, "Page Not Found!"));
    });

//middleWares
    app.use( (err, req, res, next) => {
        let { statusCode = 500, message = "something went wrong!" } = err;    
        res.status(statusCode).render("error.ejs", { message });
    });


//1st step start server
    app.listen(8080, () => {
       console.log("server is listening to port 8080");
    });