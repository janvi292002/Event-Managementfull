const Organization = require("../models/organization");

exports.createOrganization = async (req, res) => {
  try {
    const Org = await Organization.create(req.body);
    res.status(201).json(Org);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating Organization", error: error.message });
  }
};

exports.getOrganizations = async (req, res) => {
  const Org = await Organization.find();
  res.json(Org);
};

exports.getOrganization = async (req, res) => {
  const Org = await Organization.findById(req.params.id);
  if (!Org) return res.status(404).json({ message: "Organization not found" });
  res.json(Org);
};

exports.updateOrganization = async (req, res) => {
  const Org = await Organization.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(Org);
};

exports.deleteOrganization = async (req, res) => {
  await Organization.findByIdAndDelete(req.params.id);
  res.json({ message: "Organization deleted successfully" });
};
