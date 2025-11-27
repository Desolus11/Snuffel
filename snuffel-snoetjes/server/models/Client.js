const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  pets: [
    {
      name: {
        type: String,
        required: true,
      },
      breed: {
        type: String,
        required: true,
      },
      age: {
        type: Number,
        required: true,
      },
      notes: {
        type: String,
      },
    },
  ],
});

module.exports = mongoose.model('Client', clientSchema);
