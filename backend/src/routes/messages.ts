import { Router, Response } from "express";
import Message from "../models/Message";
import { authenticate, requireRole, AuthRequest } from "../middleware/auth";

const router = Router();

// @route   GET /api/messages
// @desc    Get current user's message history
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const messages = await Message.find({ user: req.user?.id }).sort({ createdAt: 1 });
    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching messages", error });
  }
});

// @route   GET /api/messages/all
// @desc    Get all concierge messages across guests (Admin/Staff only)
router.get("/all", authenticate, requireRole(["admin", "staff"]), async (_req: AuthRequest, res: Response) => {
  try {
    const messages = await Message.find()
      .populate("user", "name email")
      .sort({ createdAt: 1 });
    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching all messages", error });
  }
});

// @route   POST /api/messages
// @desc    Send a message and get an automated concierge reply
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  const { text } = req.body;

  try {
    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Message text is required" });
    }

    // 1. Save guest message
    const guestMessage = new Message({
      user: req.user?.id,
      sender: "guest",
      text: text.trim(),
    });
    const savedGuestMessage = await guestMessage.save();

    // 2. Determine concierge reply based on keywords
    const lowerText = text.toLowerCase();
    let replyText = "Thank you for contacting the concierge. A member of our team has been notified and will assist you shortly.";

    if (lowerText.includes("towel") || lowerText.includes("clean") || lowerText.includes("housekeeping")) {
      replyText = "Housekeeping has been notified. We will deliver fresh items / service to your suite within 15 minutes.";
    } else if (lowerText.includes("food") || lowerText.includes("eat") || lowerText.includes("dinner") || lowerText.includes("breakfast") || lowerText.includes("room service")) {
      replyText = "Absolutely! You can browse our gourmet menu and order directly using the 'Room Service' tab in your portal.";
    } else if (lowerText.includes("pool") || lowerText.includes("spa") || lowerText.includes("gym") || lowerText.includes("amenity")) {
      replyText = "Our Infinity Pool and Summit Gym are open. You can book custom appointments at the Imperial Spa directly through the 'Amenities' tab.";
    } else if (lowerText.includes("checkout") || lowerText.includes("late") || lowerText.includes("leave")) {
      replyText = "Standard check-out is 11:00 AM. I have submitted a request for your late check-out to the front desk. A confirmation message will be sent shortly.";
    } else if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
      replyText = "Warm greetings from the Grand Hotel Concierge! How may I assist you in making your stay exceptional today?";
    }

    // 3. Save concierge response (simulated delay is handled on frontend, but we save it in database so it is persistent)
    const conciergeMessage = new Message({
      user: req.user?.id,
      sender: "concierge",
      text: replyText,
    });
    // Set timestamp slightly in future (+1 second) so it shows up in correct order
    conciergeMessage.createdAt = new Date(Date.now() + 1000);
    const savedConciergeMessage = await conciergeMessage.save();

    return res.status(201).json({
      guestMessage: savedGuestMessage,
      conciergeMessage: savedConciergeMessage,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error sending message", error });
  }
});

export default router;
