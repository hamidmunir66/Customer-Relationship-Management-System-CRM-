import User from "../model/user.js";

export const getTeam = async (req, res) => {
  const team = await User.find({ role: { $ne: "Admin" } }).select("-password");
  res.json(team);
};
