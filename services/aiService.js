export const analyzeSentiment = async (reviews) => {

  let positive = 0
  let negative = 0

  const positiveWords = ["great", "amazing", "best", "good", "engaging"]
  const negativeWords = ["bad", "boring", "confusing", "worst"]

  reviews.forEach(review => {

    const text = review.toLowerCase()

    positiveWords.forEach(word => {
      if(text.includes(word)) positive++
    })

    negativeWords.forEach(word => {
      if(text.includes(word)) negative++
    })

  })

  if(positive > negative) return "Positive"

  if(positive === negative) return "Mixed"

  return "Negative"

}