const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1, default: 1 },
  image: { type: String, required: true },
  isCustomized: { type: Boolean, default: false },
  customization: {
    userPhotoUrl: String,
    headingText: String,
    subtext: String,
    font: String,
    textColor: String,
    size: String,
    color: String
  }
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      index: true
    },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true, index: true },
      email: { type: String, default: '' },
      shippingAddress: { type: String, required: true }
    },
    items: [orderItemSchema],
    itemsSubtotal: { type: Number, required: true },
    deliveryCost: { type: Number, default: 0 },
    giftWrapCost: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ['whatsapp_direct', 'online_gateway', 'cod'],
      default: 'whatsapp_direct'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending'
    },
    status: {
      type: String,
      enum: ['received', 'design_verified', 'in_printing', 'packaged', 'shipped', 'delivered', 'cancelled'],
      default: 'received',
      index: true
    },
    notes: String
  },
  {
    timestamps: true
  }
);

orderSchema.pre('save', function (next) {
  if (!this.orderNumber) {
    this.orderNumber = `CPS-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);

