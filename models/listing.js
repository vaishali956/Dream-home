
const mongoose =  require("mongoose");
const Schema = mongoose.Schema;
const Review = require ("./review.js");


const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        match: /^[A-Za-z0-9\s\-/]+$/,
    },
    description: {
        type: String,
        required: true,
    },
    image:{
        url: String,
        filename: String,
    },
    price: Number,
    location: String,
    country: String,
    street: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    category: {
        type: String,
        enum: ["mountain", "arctic", "farms", "deserts"]
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
       await Review.deleteMany({_id: {$in: listing.reviews} });
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;