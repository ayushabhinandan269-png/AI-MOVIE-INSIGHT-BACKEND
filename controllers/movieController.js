import { fetchMovieDetails } from "../services/movieService.js"
import { fetchReviews } from "../services/reviewService.js"
import { analyzeSentiment } from "../services/aiService.js"

export const getMovieInsights = async (req, res) => {

  try {

    const { id } = req.params

    const movie = await fetchMovieDetails(id)

    const reviews = await fetchReviews(movie)

    const sentiment = await analyzeSentiment(reviews)

    res.json({
      movie,
      reviews,
      sentiment
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Something went wrong"
    })

  }

}