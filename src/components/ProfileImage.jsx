import { useState } from 'react'

const ProfileImage = () => {
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <div className="w-48 h-48 rounded-full overflow-hidden mx-auto lg:mx-0 mb-8 ring-4 ring-blue-500 dark:ring-blue-400 ring-offset-4 ring-offset-white dark:ring-offset-gray-800">
      {!imageError ? (
        <img 
          src="/assets/images/profile.png" 
          alt="Muhammad Athar" 
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 flex items-center justify-center text-white text-4xl font-bold">
          MA
        </div>
      )}
    </div>
  )
}

export default ProfileImage
