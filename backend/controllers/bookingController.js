const Booking = require("../models/Booking");
const Expert = require("../models/Expert");

/**
 * CREATE BOOKING (FINAL STABLE VERSION)
 */
exports.createBooking = async (req, res) => {
  try {
    const { expert, name, email, phone, date, timeSlot, notes } = req.body;

    // Basic validation
    if (!expert || !name || !email || !phone || !date || !timeSlot) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    // Find expert
    const expertDoc = await Expert.findById(expert);

    if (!expertDoc) {
      return res.status(404).json({
        message: "Expert not found"
      });
    }

    // Find selected date
    const dateEntry = expertDoc.availableSlots.find(
      (d) => d.date === date
    );

    if (!dateEntry) {
      return res.status(400).json({
        message: "Invalid date selected"
      });
    }

    // Check if slot is still available
    if (!dateEntry.slots.includes(timeSlot)) {
      return res.status(400).json({
        message: "Slot already booked or unavailable"
      });
    }

    // Create booking
    const booking = await Booking.create({
      expert,
      name,
      email,
      phone,
      date,
      timeSlot,
      notes
    });

    // Remove booked slot
    dateEntry.slots = dateEntry.slots.filter(
      (slot) => slot !== timeSlot
    );

    await expertDoc.save();

    // Emit real-time update
    req.io.emit("slotBooked", {
      expertId: expert,
      date,
      timeSlot
    });

    res.status(201).json({
      message: "Booking successful",
      booking
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Slot already booked"
      });
    }

    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};


/**
 * GET BOOKINGS BY EMAIL
 */
exports.getBookingsByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const bookings = await Booking.find({ email })
      .populate({
        path: "expert",
        select: "name category experience rating"
      })
      .sort({ createdAt: -1 });

    res.json(bookings);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};


/**
 * UPDATE BOOKING STATUS
 */
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.json({
      message: "Status updated",
      booking
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};