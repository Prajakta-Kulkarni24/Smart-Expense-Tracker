 const express = require("express");
const { registerUser, loginUser, updateProfile, uploadProfilePicture, removeProfilePicture, changePassword} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

const upload = require("../middleware/upload");

// Register Route
router.post("/register", registerUser);

// Login Route
router.post("/login", loginUser);

// Update Profile Route
router.put("/profile", protect, updateProfile);

router.put("/profile-picture", protect,

  upload.single("profilePic"),
  uploadProfilePicture  
);

router.delete("/profile-picture", protect,
    removeProfilePicture
);

router.put("/change-password", protect, changePassword);

module.exports = router;