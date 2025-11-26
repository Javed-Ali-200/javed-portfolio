import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-gray-700"
      aria-label="Toggle dark mode"
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform ${
          isDark ? 'translate-x-7' : 'translate-x-1'
        }`}
      >
        <div className="flex h-full w-full items-center justify-center">
          {isDark ? (
            <FaMoon className="h-3 w-3 text-gray-700" />
          ) : (
            <FaSun className="h-3 w-3 text-yellow-500" />
          )}
        </div>
      </span>
    </button>
  )
}

export default ThemeToggle
