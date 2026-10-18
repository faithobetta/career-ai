
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 text-gray-600">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold text-blue-600"
            >
              CareerAI
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6">
              Your personal AI career coach. Learn new skills,
              explore career paths, and take the next step
              towards your future.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-blue-600">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-600">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Your Learning
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/careers" className="hover:text-blue-600">
                  Learning Paths
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-600">
                  Track Your Progress
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Account
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/account" className="hover:text-blue-600">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-600">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} CareerAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
