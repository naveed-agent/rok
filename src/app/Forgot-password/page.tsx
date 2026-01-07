'use client'

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white px-4">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          Reset Password
        </h1>

        <p className="text-gray-400 text-sm mb-4 text-center">
          Enter your email to receive a reset link
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-6 px-4 py-2 rounded bg-black border border-gray-700 text-white"
        />

        <button className="w-full py-2 bg-green-600 rounded hover:bg-green-700 transition">
          Reset Password
        </button>

        <p className="mt-6 text-center">
          <a href="/login" className="text-green-400 hover:underline">
            Back to Login
          </a>
        </p>
      </div>
    </main>
  )
}
