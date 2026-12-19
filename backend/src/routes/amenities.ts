import { Router, Response } from "express";
import AmenityBooking from "../models/AmenityBooking";
import { authenticate, requireRole, AuthRequest } from "../middleware/auth";

const router = Router();

// @route   POST /api/amenities/book
// @desc    Book a premium amenity
router.post("/book", authenticate, async (req: AuthRequest, res: Response) => {
  const { amenityName, bookingDate, timeSlot, guests, price } = req.body;

  try {
    if (!amenityName || !bookingDate || !timeSlot || !guests) {
      return res.status(400).json({ message: "Please provide all booking details" });
    }

    const newBooking = new AmenityBooking({
      user: req.user?.id,
      amenityName,
      bookingDate: new Date(bookingDate),
      timeSlot,
      guests: Number(guests),
      price: Number(price) || 0,
    });

    const savedBooking = await newBooking.save();
    return res.status(201).json(savedBooking);
  } catch (error) {
    return res.status(500).json({ message: "Server error booking amenity", error });
  }
});

// @route   GET /api/amenities
// @desc    Get all amenity bookings (Admin/Staff only)
router.get("/", authenticate, requireRole(["admin", "staff"]), async (_req: AuthRequest, res: Response) => {
  try {
    const bookings = await AmenityBooking.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching all amenity bookings", error });
  }
});

// @route   GET /api/amenities/my
// @desc    Get current user's amenity bookings
router.get("/my", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await AmenityBooking.find({ user: req.user?.id }).sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching user amenity bookings", error });
  }
});

export default router;
