const { body } = require("express-validator");

const updateProfileValidator = [
  body("username")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),

  body("bio")
    .optional()
    .isLength({ max: 150 })
    .withMessage("Bio must be less than 150 characters")
];

module.exports = {
  updateProfileValidator
};