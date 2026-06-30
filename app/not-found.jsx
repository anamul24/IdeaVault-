import Link from "next/link";

export default function NotFound() {
  return (
     <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {
         <div className="max-w-md w-full text-center">
          {
             <h2 className="text-9xl font-bold font-heading text-indigo-100 mb-4">
              404
            </h2>
          }
          {
             <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Page Not Found
            </h3>
          }
          {
             <p className="text-gray-500 mb-8">
              The page you are looking for doesn't exist or has been moved.
            </p>
          }
          {
             <Link
              href="/"
              className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
            >
              Go back home
            </Link>
          }
        </div>
      }
    </div>
  );
}
