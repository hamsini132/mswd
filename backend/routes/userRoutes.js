const express = require("express");
const { getProfile, login, signup, logoutUser } = require("../controllers/userController.js");
const  isAuth = require("../middleware/isAUth.js");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);  // login should usually be POST, not GET
router.get("/profile", isAuth, getProfile);
router.post("/logout", isAuth, logoutUser); // logout better as POST

module.exports = router;
