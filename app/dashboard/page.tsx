import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { signOut } from "next-auth/react";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const userRole = (session.user as any)?.role || "user";

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {session.user?.name || session.user?.email}
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                {userRole}
              </span>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Welcome to Dashboard!</h2>
            <p className="text-gray-600 mb-4">
              You are logged in as: <strong>{session.user?.name || session.user?.email}</strong>
            </p>
            <p className="text-gray-600 mb-4">
              Your role is: <strong className="capitalize">{userRole}</strong>
            </p>

            <div className="mt-6 space-y-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-semibold mb-2">Available Actions:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>View your profile</li>
                  <li>Access user resources</li>
                  {userRole === "admin" && (
                    <>
                      <li>Access admin panel</li>
                      <li>Manage users</li>
                    </>
                  )}
                </ul>
              </div>

              {userRole === "admin" && (
                <a
                  href="/admin"
                  className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Go to Admin Panel
                </a>
              )}

              <a
                href="/user"
                className="inline-block mt-4 ml-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Go to User Page
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

