import express from "express"
import { getMovieInsights } from "../controllers/movieController.js"
import { getSentiment } from "../controllers/sentimentController.js"

const router = express.Router()

router.get("/:id", getMovieInsights)

router.post("/sentiment", getSentiment)

export default router