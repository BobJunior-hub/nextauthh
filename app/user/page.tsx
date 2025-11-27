import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default async function UserPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">User Page</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/dashboard"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Dashboard
              </a>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">User Profile</h2>
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h3 className="text-xl font-semibold mb-4">Your Information</h3>
              <div className="space-y-2">
                <p>
                  <strong>Name:</strong> {session.user?.name || "N/A"}
                </p>
                <p>
                  <strong>Email:</strong> {session.user?.email || "N/A"}
                </p>
                <p>
                  <strong>Role:</strong>{" "}
                  <span className="capitalize">
                    {(session.user as any)?.role || "user"}
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-4">User Resources</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>View your profile</li>
                <li>Edit your settings</li>
                <li>Access user-only content</li>
                <li>View your activity</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

