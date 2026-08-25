const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  cart: [
    {
      bag:      { type: mongoose.Schema.Types.ObjectId, ref: 'Bag' },
      quantity: { type: Number, default: 1 }
    }
  ],
  orders: [
    {
      items: [
        {
          bag:      { type: mongoose.Schema.Types.ObjectId, ref: 'Bag' },
          quantity: Number,
          price:    Number
        }
      ],
      totalAmount: Number,
      status:      { type: String, default: 'Pending' },
      orderedAt:   { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
