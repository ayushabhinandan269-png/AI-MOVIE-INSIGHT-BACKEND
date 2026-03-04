import { analyzeSentiment } from "../services/aiService.js"

export const getSentiment = async (req, res) => {

  try {

    const { reviews } = req.body

    if (!reviews || reviews.length === 0) {
      return res.status(400).json({
        message: "Reviews are required for sentiment analysis"
      })
    }

    const sentiment = await analyzeSentiment(reviews)

    res.json({
      sentiment
    })

  } catch (error) {

    console.error("Sentiment error:", error)

    res.status(500).json({
      message: "Failed to analyze sentiment"
    })

  }

}