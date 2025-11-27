const Client = require('../models/Client');

// @desc    Get all clients
// @route   GET /api/v1/clients
// @access  Public
exports.getClients = async (req, res, next) => {
  try {
    const clients = await Client.find();
    res.status(200).json({ success: true, data: clients });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Create new client
// @route   POST /api/v1/clients
// @access  Public
exports.createClient = async (req, res, next) => {
  try {
    const client = await Client.create(req.body);
    res.status(201).json({ success: true, data: client });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Update client
// @route   PUT /api/v1/clients/:id
// @access  Public
exports.updateClient = async (req, res, next) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!client) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: client });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Delete client
// @route   DELETE /api/v1/clients/:id
// @access  Public
exports.deleteClient = async (req, res, next) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};
