

const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing : Joi.object({
       title: Joi.string()
        .min(3)
        .max(50)
        .required(),
       description: Joi.string().required().min(5).max(1000),
       location: Joi.string().required(),
       street: Joi.string().required(),
       country: Joi.string().required(),
       price: Joi.number().required().min(0),
       image: Joi.string().allow("", null)
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
       rating: Joi.number().required().min(1).max(5),
       comment: Joi.string().required(),
    }).required()
});