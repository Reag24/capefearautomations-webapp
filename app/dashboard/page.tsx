import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              🦞 Welcome to Cape Fear Automations!
            </h1>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md"
              >
                Sign out
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-green-50 border-2 border-green-200 rounded-lg">
              <p className="text-lg text-green-800">
                ✅ <strong>You're authenticated!</strong>
              </p>
              <p className="mt-2 text-sm text-green-700">
                Email: {user.email}
              </p>
              <p className="mt-1 text-sm text-green-700">
                User ID: {user.id}
              </p>
            </div>

            <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
              <h2 className="text-xl font-semibold text-blue-900 mb-2">
                🚀 Next Steps
              </h2>
              <p className="text-blue-800">
                The app is ready to build on! Features coming soon...
              </p>
            </div>

            <div className="p-6 bg-purple-50 border-2 border-purple-200 rounded-lg">
              <h2 className="text-xl font-semibold text-purple-900 mb-2">
                🛠️ Developer Info
              </h2>
              <ul className="list-disc list-inside text-purple-800 space-y-1">
                <li>Built with Next.js 14 + TypeScript</li>
                <li>Supabase Auth enabled</li>
                <li>Styled with Tailwind CSS</li>
                <li>Ready to deploy to Vercel</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
