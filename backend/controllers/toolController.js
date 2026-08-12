const { validationResult } = require('express-validator');
const Tool = require('../models/Tool');
const { sanitizeObject } = require('../utils/sanitizer');

/**
 * Small helper to end a request early with a standardized validation
 * error response if express-validator found any issues.
 */
const handleValidationErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
    return true;
  }
  return false;
};

/**
 * @desc    Get all tools, with optional search and category filtering
 * @route   GET /api/tools
 * @access  Public
 * @query   search - free-text search across name, description, owner
 * @query   category - filter by exact category
 * @query   availability - filter by "true" or "false"
 */
const getTools = async (req, res, next) => {
  try {
    const { search, category, availability } = req.query;
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    if (category) {
      filter.category = category;
    }

    if (availability === 'true' || availability === 'false') {
      filter.availability = availability === 'true';
    }

    const tools = await Tool.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tools.length,
      data: tools,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single tool by ID
 * @route   GET /api/tools/:id
 * @access  Public
 */
const getToolById = async (req, res, next) => {
  try {
    const tool = await Tool.findById(req.params.id);

    if (!tool) {
      return res.status(404).json({
        success: false,
        message: 'Tool not found',
      });
    }

    res.status(200).json({
      success: true,
      data: tool,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new tool
 * @route   POST /api/tools
 * @access  Private (requires mock auth token)
 */
const createTool = async (req, res, next) => {
  try {
    if (handleValidationErrors(req, res)) return;

    const sanitizedBody = sanitizeObject(req.body);
    const tool = await Tool.create(sanitizedBody);

    res.status(201).json({
      success: true,
      message: 'Tool created successfully',
      data: tool,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing tool
 * @route   PUT /api/tools/:id
 * @access  Private (requires mock auth token)
 */
const updateTool = async (req, res, next) => {
  try {
    if (handleValidationErrors(req, res)) return;

    const sanitizedBody = sanitizeObject(req.body);

    const tool = await Tool.findByIdAndUpdate(req.params.id, sanitizedBody, {
      new: true,
      runValidators: true,
    });

    if (!tool) {
      return res.status(404).json({
        success: false,
        message: 'Tool not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Tool updated successfully',
      data: tool,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a tool
 * @route   DELETE /api/tools/:id
 * @access  Private (requires mock auth token)
 */
const deleteTool = async (req, res, next) => {
  try {
    const tool = await Tool.findByIdAndDelete(req.params.id);

    if (!tool) {
      return res.status(404).json({
        success: false,
        message: 'Tool not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Tool deleted successfully',
      data: tool,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTools,
  getToolById,
  createTool,
  updateTool,
  deleteTool,
};
