const Listing = require("./models/listing.js");
const Review = require("./models/review.js")
const { listingSchema } = require("./Schema.js");
const ExpressError = require("./utils/ExpressError.js");
const { reviewSchema } = require("./Schema.js");

module.exports.isLoggedIn = (req, res, next) => {
    
    if(!req.isAuthenticated()) {
        // redirecti url
        req.session.redirectUrl = req.originalUrl || "listings";
        req.flash("error", "you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl =  (req, res, next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async (req, res, next) => {
        let {id} = req.params;
        let listing = await Listing.findById(id);
        if( !listing.owner._id.equals(res.locals.currentUser._id)) {
            req.flash("error", "you are not the owner of this listing");
            return res.redirect(`/listings/${id}`);
        }
        next();
}

module.exports.validateListing = (req, res, next) => {
    let {error} = listingSchema.validate(req.body); 
    if(error) {
       let errmsg = error.details.map(el => el.message).join(",");
       throw new ExpressError(400, errmsg);
    }
    else{
        next();
    }
}

module.exports.validateReview = (req, res, next) => {
    let {error} = reviewSchema.validate(req.body); 
    if(error) {
       let errmsg = error.details.map(el => el.message).join(",");
       throw new ExpressError(400, errmsg);
    }
    else{
        next();
    }
}

module.exports.isReviewAuther = async (req, res, next) => {
        let {reviewId, id} = req.params;
        let review = await Review.findById(reviewId);
        if( !review.author.equals(res.locals.currentUser._id)) {
            req.flash("error", "you are not the auther of this review");
            return res.redirect(`/listings/${id}`);
        }
        next();
}
