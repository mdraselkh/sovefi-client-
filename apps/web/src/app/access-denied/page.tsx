export default function AccessDenied() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <h1 className="text-3xl font-bold text-red-600">Access Denied</h1>
                <p className="mt-2 text-gray-600">You don’t have permission to view this page.</p>
                <a href="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Go Back Home
                </a>
            </div>
        </div>
    );
}
