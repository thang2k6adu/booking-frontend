"use client"
import { Button } from "~/components/ui/button"

const navigationItems = ["Find a Property", "Share Stories", "Rental Guides", "Download Mobile App"]

type Props = {
  isOpen: boolean
}

export default function MobileNavigation({ isOpen }: Props) {
  if (!isOpen) return null

  return (
    <div className="md:hidden border-t border-gray-100">
      <div className="px-2 pt-2 pb-3 space-y-1">
        {navigationItems.map((item) => (
          <a
            key={item}
            href="#"
            className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
          >
            {item}
          </a>
        ))}
        <div className="pt-2">
          <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white rounded-full">
            Become A Host
          </Button>
        </div>
      </div>
    </div>
  )
}