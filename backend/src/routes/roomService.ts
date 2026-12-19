import { Router, Response } from "express";
import RoomServiceOrder from "../models/RoomServiceOrder";
import { authenticate, requireRole, AuthRequest } from "../middleware/auth";

const router = Router();

// @route   POST /api/room-service
// @desc    Place a room service order
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  const { items } = req.body;

  try {
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Please provide order items" });
    }

    // Calculate total price
    let totalPrice = 0;
    const orderItems = items.map((item: any) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity) || 1;
      totalPrice += price * quantity;
      return {
        name: item.name,
        price,
        quantity,
      };
    });

    const newOrder = new RoomServiceOrder({
      user: req.user?.id,
      items: orderItems,
      totalPrice,
      status: "pending",
    });

    const savedOrder = await newOrder.save();
    return res.status(201).json(savedOrder);
  } catch (error) {
    return res.status(500).json({ message: "Server error creating room service order", error });
  }
});

// @route   GET /api/room-service
// @desc    Get all room service orders (Admin/Staff only)
router.get("/", authenticate, requireRole(["admin", "staff"]), async (_req: AuthRequest, res: Response) => {
  try {
    const orders = await RoomServiceOrder.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching all orders", error });
  }
});

// @route   GET /api/room-service/my
// @desc    Get current user's room service orders
router.get("/my", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await RoomServiceOrder.find({ user: req.user?.id }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching user orders", error });
  }
});

export default router;
