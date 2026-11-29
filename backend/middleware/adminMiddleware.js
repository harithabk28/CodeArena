
const admin = (req, res, next) => {
    try {

        // Check whether the user is logged in
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required. Please login."
            });
        }

        // Check whether the logged-in user is an admin
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        // Allow admin to continue
        next();

    } catch (error) {

        return res.status(500).json({
            message: "Server error in admin middleware",
            error: error.message
        });

    }
};

module.exports = admin;
