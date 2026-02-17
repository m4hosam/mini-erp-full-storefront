import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { UnauthorizedPage } from "@/app/pages/unauthorized-page";
import { NotFoundPage } from "@/app/pages/not-found-page";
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
