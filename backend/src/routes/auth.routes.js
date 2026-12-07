import express, { Router } from "express";
import { Login, Logout, signup , updateProfile , checkAuth } from "../controllers/auth.controllers.js";
import { protectRoute } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post("/signup" , signup);
router.post("/login" , Login);
router.post("/logout" , Logout);
router.put("/update-profile" , protectRoute , updateProfile);

router.get("/check" , protectRoute , checkAuth)


export default router