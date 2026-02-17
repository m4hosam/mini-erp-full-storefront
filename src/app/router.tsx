/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { HomePage } from "@/features/store/pages/home-page";
import { CatalogPage } from "@/features/store/pages/catalog-page";
import { ProductPage } from "@/features/store/pages/product-page";
import { TrackOrderPage } from "@/features/store/pages/track-order-page";
import { CheckoutPage } from "@/features/checkout/pages/checkout-page";
import { LoginPage } from "@/features/auth/pages/login-page";
import { RegisterPage } from "@/features/auth/pages/register-page";
import { MyOrdersPage } from "@/features/orders/pages/my-orders-page";
import { OrderDetailPage } from "@/features/orders/pages/order-detail-page";
import { MyAddressesPage } from "@/features/addresses/pages/my-addresses-page";
import { ProtectedRoute } from "@/components/auth/protected-route";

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
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "shop",
        element: <CatalogPage />,
      },
      {
        path: "products/:id",
        element: <ProductPage />,
      },
      {
        path: "track-order",
        element: <TrackOrderPage />,
      },
      {
        path: "checkout",
        element: <CheckoutPage />,
      },
      {
        path: "account/orders",
        element: (
          <ProtectedRoute>
            <MyOrdersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "account/orders/:orderNumber",
        element: (
          <ProtectedRoute>
            <OrderDetailPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "account/addresses",
        element: (
          <ProtectedRoute>
            <MyAddressesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "home",
        element: <Navigate to="/" replace />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
