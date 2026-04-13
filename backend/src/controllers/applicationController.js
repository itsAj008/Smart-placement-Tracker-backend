const Application = require("../models/Application");

async function createApplication(req, res) {
  const payload = { ...req.body, user: req.userId };
  const application = await Application.create(payload);
  return res.status(201).json(application);
}

async function getApplications(req, res) {
  const applications = await Application.find({ user: req.userId }).sort({ createdAt: -1 });
  return res.json(applications);
}

async function getApplicationById(req, res) {
  const application = await Application.findOne({ _id: req.params.id, user: req.userId });
  if (!application) {
    return res.status(404).json({ message: "Application not found." });
  }
  return res.json(application);
}

async function updateApplication(req, res) {
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true, runValidators: true }
  );

  if (!application) {
    return res.status(404).json({ message: "Application not found." });
  }
  return res.json(application);
}

async function deleteApplication(req, res) {
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!application) {
    return res.status(404).json({ message: "Application not found." });
  }
  return res.json({ message: "Application deleted." });
}

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
