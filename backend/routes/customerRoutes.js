import express from "express";
import {
  createCustomer,
  getCustomers,
  getCustomerStats,
} from "../controllers/customerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, createCustomer).get(protect, getCustomers);
router.get("/stats", protect, getCustomerStats);

export default router;
