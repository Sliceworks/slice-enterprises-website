import { useNavigate } from "react-router";

/**
 * Page displayed when a route fails to load
 * Used for chunk loading failures and other route-level errors
 */
export function RouteErrorPage() {
  const navigate = useNavigate();

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-navy">
      <div className="text-center px-6 max-w-md">
        <div className="mb-6">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Page Loading Failed
          </h1>
          <p className="text-white/60 mb-6">
            We had trouble loading this page. This might be due to a network
            issue. Please try again.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded font-medium transition"
          >
            Retry
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded font-medium transition"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
