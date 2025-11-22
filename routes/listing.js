require("dotenv").config();

const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const multer = require("multer");
const {storage, cloudinary} = require("../cloudConfig.js");
const upload = multer({storage});

const listingControllers = require("../controllers/listings.js");

router.route("/")
// index route
.get(wrapAsync(listingControllers.index))
// // Create route
.post(isLoggedIn, upload.single("listing[image]"),  validateListing, wrapAsync(listingControllers.createListing));

// New route
router.get("/new", isLoggedIn, listingControllers.renderNewForm);

// Edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingControllers.renderEditForm));

router.route("/:id")
// show route
.get(wrapAsync(listingControllers.showListings))
// Update route
.put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingControllers.updateListing))
// Delete route
.delete(isLoggedIn, isOwner, wrapAsync(listingControllers.destroyListing));




module.exports = router;