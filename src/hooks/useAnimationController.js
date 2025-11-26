import { useState, useEffect, useCallback } from 'react'

const useAnimationController = () => {
  const [isReducedMotion, setIsReducedMotion] = useState(false)
  const [animationQueue, setAnimationQueue] = useState([])

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsReducedMotion(mediaQuery.matches)

    const handleChange = (e) => setIsReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const addToQueue = useCallback((animation) => {
    if (isReducedMotion) return

    setAnimationQueue(prev => [...prev, animation])
  }, [isReducedMotion])

  const processQueue = useCallback(() => {
    if (animationQueue.length === 0) return

    const nextAnimation = animationQueue[0]
    setAnimationQueue(prev => prev.slice(1))

    // Execute animation
    if (nextAnimation.callback) {
      nextAnimation.callback()
    }
  }, [animationQueue])

  useEffect(() => {
    if (animationQueue.length > 0) {
      const timer = setTimeout(processQueue, 100)
      return () => clearTimeout(timer)
    }
  }, [animationQueue, processQueue])

  const createStaggeredAnimation = useCallback((items, delay = 100) => {
    if (isReducedMotion) {
      // Execute all at once for reduced motion
      items.forEach(item => {
        if (item.callback) item.callback()
      })
      return
    }

    items.forEach((item, index) => {
      addToQueue({
        ...item,
        delay: index * delay
      })
    })
  }, [isReducedMotion, addToQueue])

  const createTypingAnimation = useCallback((text, speed = 100, onUpdate) => {
    if (isReducedMotion) {
      onUpdate(text)
      return
    }

    let index = 0
    const timer = setInterval(() => {
      if (index <= text.length) {
        onUpdate(text.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, speed)

    return () => clearInterval(timer)
  }, [isReducedMotion])

  return {
    isReducedMotion,
    addToQueue,
    createStaggeredAnimation,
    createTypingAnimation,
    processQueue
  }
}

export default useAnimationController
