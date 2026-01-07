'use client'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white px-4">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 rounded bg-black border border-gray-700 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 rounded bg-black border border-gray-700 text-white"
        />

        <button className="w-full py-2 bg-green-600 rounded hover:bg-green-700 transition">
          Login
        </button>

        <div className="mt-4 text-center">
          <a href="/forgot-password" className="text-green-400 hover:underline">
            Forgot password?
          </a>
        </div>

        <p className="mt-6 text-center text-gray-400">
          Don’t have an account?{" "}
          <a href="/register" className="text-green-400 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </main>
  )
}
