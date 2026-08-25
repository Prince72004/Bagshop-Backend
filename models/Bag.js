const mongoose = require('mongoose');

const bagSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Bag name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  category: {
    type: String,
    enum: ['Handbag', 'Backpack', 'Wallet', 'Clutch', 'Tote', 'Sling'],
    required: true
  },
  brand: {
    type: String,
    trim: true
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  image: {
    type: String,
    default: 'default-bag.jpg'
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Bag', bagSchema);
