export default function NotFound() {
    return (
        <div className="flex h-screen items-center justify-center bg-white">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                <p className="mt-2 text-gray-600">Oops! The page you&apos;re looking for doesn&apos;t exist.</p>
                <a href="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Go Back Home
                </a>
            </div>
        </div>
    );
}
