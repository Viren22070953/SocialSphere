const { body } = require("express-validator");

const createPostValidator = [
  body("caption")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Caption must be less than 500 characters"),

  
];

const commentValidator = [
  body("text")
    .notEmpty()
    .withMessage("Comment is required")
    .isLength({ max: 300 })
    .withMessage("Comment must be less than 300 characters")
];

module.exports = {
  createPostValidator,
  commentValidator
};