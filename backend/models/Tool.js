const mongoose = require('mongoose');

const CATEGORY_OPTIONS = [
  'Power Tools',
  'Hand Tools',
  'Gardening',
  'Automotive',
  'Woodworking',
  'Painting',
  'Cleaning',
  'Electrical',
  'Plumbing',
  'Other',
];

const CONDITION_OPTIONS = ['New', 'Excellent', 'Good', 'Fair', 'Needs Repair'];

const toolSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tool name is required'],
      trim: true,
      minlength: [2, 'Tool name must be at least 2 characters long'],
      maxlength: [80, 'Tool name cannot exceed 80 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORY_OPTIONS,
        message: 'Please select a valid category',
      },
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters long'],
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    condition: {
      type: String,
      required: [true, 'Condition is required'],
      enum: {
        values: CONDITION_OPTIONS,
        message: 'Please select a valid condition',
      },
    },
    availability: {
      type: Boolean,
      default: true,
    },
    ownerName: {
      type: String,
      required: [true, 'Owner name is required'],
      trim: true,
      minlength: [2, 'Owner name must be at least 2 characters long'],
      maxlength: [60, 'Owner name cannot exceed 60 characters'],
    },
    contact: {
      type: String,
      required: [true, 'Contact information is required'],
      trim: true,
      minlength: [5, 'Contact information must be at least 5 characters long'],
      maxlength: [100, 'Contact information cannot exceed 100 characters'],
    },
  },
  {
    timestamps: true, // adds createdAt (Created Date) and updatedAt
  }
);

toolSchema.index({ name: 'text', description: 'text', ownerName: 'text' });

const Tool = mongoose.model('Tool', toolSchema);

module.exports = Tool;
module.exports.CATEGORY_OPTIONS = CATEGORY_OPTIONS;
module.exports.CONDITION_OPTIONS = CONDITION_OPTIONS;
