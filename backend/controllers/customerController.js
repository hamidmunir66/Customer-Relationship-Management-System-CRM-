import Customer from "../model/Customer.js";

export const createCustomer = async (req, res) => {
  const customer = await Customer.create({
    ...req.body,
    createdBy: req.user._id,
  });
  res.json(customer);
};

export const getCustomers = async (req, res) => {
  const customers = await Customer.find().populate("assignedTo", "name");
  res.json(customers);
};

export const getCustomerStats = async (req, res) => {
  try {
    const total = await Customer.countDocuments();

    const statusCounts = await Customer.aggregate([
      { $group: { _id: "$status", value: { $sum: 1 } } },
    ]);

    const stats = [
      { name: "Total Customers", value: total },
      { name: "New", value: 0 },
      { name: "In Progress", value: 0 },
      { name: "Closed", value: 0 },
    ];

    statusCounts.forEach((s) => {
      const stat = stats.find((i) => i.name === s._id);
      if (stat) stat.value = s.value;
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Stats error" });
  }
};
