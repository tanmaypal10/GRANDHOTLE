import { Router, Response } from "express";
import Booking from "../models/Booking";
import RoomServiceOrder from "../models/RoomServiceOrder";
import AmenityBooking from "../models/AmenityBooking";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

// @route   GET /api/billing/my
// @desc    Get detailed user invoices/receipts
router.get("/my", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    // Fetch all relevant charges
    const [bookings, roomServices, amenities] = await Promise.all([
      Booking.find({ user: userId, status: { $ne: "cancelled" } }).populate("room"),
      RoomServiceOrder.find({ user: userId }),
      AmenityBooking.find({ user: userId }),
    ]);

    // Calculate details
    let roomSubtotal = 0;
    const roomCharges = bookings.map((b: any) => {
      roomSubtotal += b.totalPrice;
      return {
        description: `${b.room?.name || "Suite"} Stay (${new Date(b.checkIn).toLocaleDateString()} - ${new Date(b.checkOut).toLocaleDateString()})`,
        amount: b.totalPrice,
        date: b.createdAt,
      };
    });

    let serviceSubtotal = 0;
    const serviceCharges = roomServices.map((o: any) => {
      serviceSubtotal += o.totalPrice;
      const itemsList = o.items.map((i: any) => `${i.name} x${i.quantity}`).join(", ");
      return {
        description: `Room Service: ${itemsList}`,
        amount: o.totalPrice,
        date: o.createdAt,
      };
    });

    let amenitySubtotal = 0;
    const amenityCharges = amenities.map((a: any) => {
      amenitySubtotal += a.price;
      return {
        description: `${a.amenityName} Booking (${a.timeSlot})`,
        amount: a.price,
        date: a.bookingDate,
      };
    });

    const subtotal = roomSubtotal + serviceSubtotal + amenitySubtotal;
    const tax = Math.round(subtotal * 0.1 * 100) / 100; // 10% Luxury Service Tax
    const grandTotal = subtotal + tax;

    return res.json({
      roomCharges,
      serviceCharges,
      amenityCharges,
      summary: {
        subtotal,
        tax,
        grandTotal,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error generating invoice", error });
  }
});

export default router;
