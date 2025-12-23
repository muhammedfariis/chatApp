import {
  getMessege,
  sendMessege
} from "../controllers/msgCntrl.js"

import express from "express"
import{AuthMiddleware}from "../middlewares/authMiddleware.js"

const router = express.Router()

router.get("/history" ,AuthMiddleware, getMessege)
router.post("/send" ,AuthMiddleware, sendMessege)

export default router