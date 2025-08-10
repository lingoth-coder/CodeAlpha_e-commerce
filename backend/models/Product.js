const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number, default: null }, // New field for discounted price (optional)
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  category: { type: String, required: true }, // e.g., Electronics, Clothing, Books
  brand: { type: String, default: '' }, // Optional
  stock: { type: Number, default: 0 }, // Inventory count
  ratings: { type: Number, default: 0 }, // Average rating (0–5)
  reviews: [
    {
      user: { type: String, required: true },
      rating: { type: Number, required: true, min: 1, max: 5 },
      comment: { type: String, default: '' },
      date: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
