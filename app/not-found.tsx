export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-500 mb-6">
        The page you’re looking for doesn’t exist.
      </p>
      <a href="/" className="text-blue-500 underline">
        Go back home
      </a>
    </div>
  );
}