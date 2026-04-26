const Booking = require("../models/booking");
const Listing = require("../models/listing");

module.exports.createBooking = async (req, res) => {
    const { id } = req.params;
    const { checkIn, checkOut } = req.body;

    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const timeDiff = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    if (nights <= 0) {
        req.flash("error", "Check-out date must be after check-in date!");
        return res.redirect(`/listings/${id}`);
    }

    const totalPrice = nights * listing.price;

    const newBooking = new Booking({
        user: req.user._id,
        listing: listing._id,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        totalPrice: totalPrice
    });

    await newBooking.save();
    req.flash("success", "Successfully booked! We look forward to hosting you.");
    res.redirect("/bookings");
};

module.exports.showBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate("listing");
    res.render("users/bookings.ejs", { bookings });
};
