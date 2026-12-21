import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-6">Welcome to Task Manager</h1>
      <div className="flex gap-4">
        <Link href="/login" className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
          Login
        </Link>
        <Link href="/signup" className="px-6 py-2 bg-gray-200 text-gray-900 rounded hover:bg-gray-300">
          Signup
        </Link>
      </div>
    </div>
  )
}
