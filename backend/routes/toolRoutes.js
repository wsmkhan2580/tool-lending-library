const express = require('express');
const { body, param } = require('express-validator');
const {
  getTools,
  getToolById,
  createTool,
  updateTool,
  deleteTool,
} = require('../controllers/toolController');
const { protect } = require('../middleware/auth');
const { CATEGORY_OPTIONS, CONDITION_OPTIONS } = require('../models/Tool');

const router = express.Router();

/**
 * Shared validation rules for creating and updating a tool.
 * Kept in one place to avoid duplication between POST and PUT routes.
 */
const toolValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Tool name is required')
    .isLength({ min: 2, max: 80 })
    .withMessage('Tool name must be between 2 and 80 characters'),

  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required')
    .isIn(CATEGORY_OPTIONS)
    .withMessage('Please select a valid category'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),

  body('condition')
    .trim()
    .notEmpty()
    .withMessage('Condition is required')
    .isIn(CONDITION_OPTIONS)
    .withMessage('Please select a valid condition'),

  body('availability')
    .optional()
    .isBoolean()
    .withMessage('Availability must be true or false'),

  body('ownerName')
    .trim()
    .notEmpty()
    .withMessage('Owner name is required')
    .isLength({ min: 2, max: 60 })
    .withMessage('Owner name must be between 2 and 60 characters'),

  body('contact')
    .trim()
    .notEmpty()
    .withMessage('Contact information is required')
    .isLength({ min: 5, max: 100 })
    .withMessage('Contact information must be between 5 and 100 characters'),
];

const idValidationRule = [
  param('id').isMongoId().withMessage('Invalid tool ID format'),
];

router
  .route('/')
  .get(getTools)
  .post(protect, toolValidationRules, createTool);

router
  .route('/:id')
  .get(idValidationRule, getToolById)
  .put(protect, idValidationRule, toolValidationRules, updateTool)
  .delete(protect, idValidationRule, deleteTool);

module.exports = router;
