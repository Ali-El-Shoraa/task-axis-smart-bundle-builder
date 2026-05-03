import type { FallbackProps } from "react-error-boundary";
import {
  useRouteError,
  useNavigate,
  isRouteErrorResponse,
} from "react-router-dom";

export const ErrorState = ({
  error: propsError,
  resetErrorBoundary,
}: Partial<FallbackProps>) => {
  const routeError = useRouteError();
  const navigate = useNavigate();

  const getErrorMessage = (): string => {
    if (propsError instanceof Error) return propsError.message;
    if (
      propsError &&
      typeof propsError === "object" &&
      "message" in propsError
    ) {
      return String(propsError.message);
    }

    if (isRouteErrorResponse(routeError)) {
      return (
        routeError.statusText || routeError.data?.message || "Page not found"
      );
    }

    if (routeError instanceof Error) return routeError.message;

    if (typeof routeError === "string") return routeError;

    return "An unexpected error occurred";
  };

  const handleRetry = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      navigate("/");
      window.location.reload();
    }
  };

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center p-4">
      <h3 className="text-2xl font-bold text-red-600">Something went wrong!</h3>
      <p className="text-gray-500 mb-4">{getErrorMessage()}</p>
      <button
        onClick={handleRetry}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        {resetErrorBoundary ? "Try Again" : "Go to Home"}
      </button>
    </div>
  );
};
