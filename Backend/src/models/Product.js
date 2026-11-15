const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 chars']
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      index: true
    },
    category: {
      type: String,
      required: true,
      index: true,
      enum: ['mugs', 'tshirts', 'lamps', 'frames', 'stone', 'pillows', 'bottles', 'keychains', 'plates', 'all']
    },
    tagline: {
      type: String,
      default: ''
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true
    },
    originalPrice: {
      type: Number,
      required: true
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5,
      index: true
    },
    reviewsCount: {
      type: Number,
      default: 0
    },
    badge: {
      type: String,
      default: ''
    },
    customType: {
      type: String,
      default: 'mug'
    },
    image: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    features: [String],
    customOptions: {
      hasImageUpload: { type: Boolean, default: true },
      hasCustomText: { type: Boolean, default: true },
      mockupStyle: { type: String, default: 'mug' },
      colors: [String],
      sizes: [String]
    },
    isAvailable: {
      type: Boolean,
      default: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// High-concurrency compound index
productSchema.index({ category: 1, price: 1, rating: -1 });

module.exports = mongoose.model('Product', productSchema);

