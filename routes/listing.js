const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");
// const listings = require("../routes/listing.js");

const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");

const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })

// index route & post || create route
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
    isLoggedIn,
    validateListing,
    upload.single('listing[image]'),
    wrapAsync(listingController.createListing)
    );

    
// CREATE ROUTE
router.get(
    "/new",
    isLoggedIn, 
    listingController.renderNewForm
);


// show || read & update & delete route
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing))
    .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing))



//Index route
// router.get(
//     "/", 
//     wrapAsync(listingController.index)
// );

// // CREATE ROUTE
// router.get(
//     "/new",
//     isLoggedIn, 
//     listingController.renderNewForm
// );

// show/Read route
// router.get(
//     "/:id",
//     wrapAsync(listingController.showListing),

//  );


// post route // create
// router.post("/",
//     isLoggedIn,
//     validateListing,
//     wrapAsync(listingController.createListing)
// );

//Edit Route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
);
// Update route
// router.put("/:id",
//     isLoggedIn,
//     isOwner,
//     validateListing,
//     wrapAsync(listingController.updateListing)
// );

// Delete route
// router.delete("/:id",
//     isLoggedIn,
//     isOwner,
//     wrapAsync(listingController.destroyListing)
// );

module.exports = router;