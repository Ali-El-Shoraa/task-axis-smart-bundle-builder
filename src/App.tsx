import { router } from "./routes/router.tsx";
import { RouterProvider } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { Suspense, useEffect } from "react";
import { LoadingState } from "./components/shared/LoadingState.tsx";
import { ErrorState } from "./components/shared/ErrorState.tsx";

export default function App() {
  useEffect(() => {
    if (import.meta.env.PROD) {
      console.log = () => {};
      console.error = () => {};
      console.debug = () => {};
    }
  }, []);

  return (
    <>
      <ErrorBoundary
        FallbackComponent={ErrorState}
        onReset={() => window.location.reload()}
      >
        <Suspense fallback={<LoadingState />}>
          <RouterProvider router={router} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
