import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";

const UnauthorizedPage = () => (
  <div className="flex h-screen items-center justify-center">
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold">403 - Unauthorized</h2>
      <p className="text-muted-foreground">
        You don't have permission to access this page
      </p>
      <a href="/" className="text-primary hover:underline inline-block">
        Return to Home
      </a>
    </div>
  </div>
);

const NotFoundPage = () => (
  <div className="flex h-screen items-center justify-center">
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold">404 - Page Not Found</h2>
      <p className="text-muted-foreground">
        The page you're looking for doesn't exist
      </p>
      <a href="/" className="text-primary hover:underline inline-block">
        Return to Home
      </a>
    </div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
