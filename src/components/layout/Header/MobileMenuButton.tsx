"use client"
import { Menu } from "lucide-react"

type Props = {
  isOpen: boolean
  toggle: () => void
}

export default function MobileMenuButton({ isOpen, toggle }: Props) {
  return (
    <button
      onClick={toggle}
      className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
    >
      <Menu className="h-5 w-5" />
    </button>
  )
}