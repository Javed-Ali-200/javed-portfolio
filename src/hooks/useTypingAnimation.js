import { useState, useEffect } from 'react'

const useTypingAnimation = (text, speed = 100, delay = 0) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, currentIndex === 0 ? delay : speed)

      return () => clearTimeout(timeout)
    } else {
      setIsComplete(true)
    }
  }, [currentIndex, text, speed, delay])

  const reset = () => {
    setDisplayText('')
    setCurrentIndex(0)
    setIsComplete(false)
  }

  return { displayText, isComplete, reset }
}

export default useTypingAnimation
