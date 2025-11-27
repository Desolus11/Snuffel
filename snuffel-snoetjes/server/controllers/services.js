const Service = require('../models/Service');

// @desc    Get all services
// @route   GET /api/v1/services
// @access  Public
exports.getServices = async (req, res, next) => {
  try {
    const services = await Service.find();
    res.status(200).json({ success: true, data: services });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Create new service
// @route   POST /api/v1/services
// @access  Public
exports.createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, data: service });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Update service
// @route   PUT /api/v1/services/:id
// @access  Public
exports.updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: service });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Delete service
// @route   DELETE /api/v1/services/:id
// @access  Public
exports.deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};
