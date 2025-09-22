const navigationItems = ["Find a Property", "Share Stories", "Rental Guides", "Download Mobile App"]

export default function Navigation() {
  return (
    <nav className="hidden md:flex items-center space-x-8">
      {navigationItems.map((item) => (
        <a
          key={item}
          href="#"
          className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
        >
          {item}
        </a>
      ))}
    </nav>
  )
}