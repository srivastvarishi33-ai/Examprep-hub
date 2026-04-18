import Link from "next/link"

export default function Footer() {
  return (
    <footer className="w-full border-t bg-white py-8">
      <div className="container mx-auto px-4 md:flex md:items-center md:justify-between">
        <div className="flex justify-center md:justify-start mb-4 md:mb-0">
          <span className="text-sm text-gray-500 sm:text-center">
            © {new Date().getFullYear()} <Link href="/" className="hover:underline">ExamPrep Hub™</Link>. All Rights Reserved.
          </span>
        </div>
        <ul className="flex flex-wrap items-center justify-center text-sm text-gray-500 sm:mt-0 space-x-4 md:space-x-6">
          <li>
            <Link href="/about" className="hover:underline">About</Link>
          </li>
          <li>
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
