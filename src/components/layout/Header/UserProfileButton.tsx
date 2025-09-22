"use client"
import { User } from "lucide-react"

export default function UserProfileButton() {
  return (
    <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
      <User className="h-5 w-5" />
    </button>
  )
}