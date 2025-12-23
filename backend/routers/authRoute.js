import {
  register,
  loginAndOtp,
  verifyOtp
} from "../controllers/authCntrl.js"
import express from "express"

const router = express.Router()

router.post("/register" , register)

router.post("/login/otp" , loginAndOtp)

router.post("/login/otp/verify" , verifyOtp)

export default router