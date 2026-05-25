import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { CustomerLayout } from "./layouts/CustomerLayout";

// Customer pages
import { HomePage } from "./pages/customer/HomePage";
import { ProductListPage } from "./pages/customer/ProductListPage";
import { ProductDetailPage } from "./pages/customer/ProductDetailPage";
import { CartPage } from "./pages/customer/CartPage";
import { CheckoutPage } from "./pages/customer/CheckoutPage";
import { ProfilePage } from "./pages/customer/ProfilePage";
import { SettingsPage } from "./pages/customer/SettingsPage";
import { PaymentMethodsPage } from "./pages/customer/PaymentMethodsPage";
import { OrdersPage } from "./pages/customer/OrdersPage";
import { LoginPage } from "./pages/customer/LoginPage";
import { RegisterPage } from "./pages/customer/RegisterPage";
import { RequireAuth } from "./components/RequireAuth";

// Admin pages
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminProductList } from "./pages/admin/AdminProductList";
import { AdminProductCreate } from "./pages/admin/AdminProductCreate";
import { AdminOrders } from "./pages/admin/AdminOrders";
import { AdminCustomers } from "./pages/admin/AdminCustomers";
import { AdminAnalytics } from "./pages/admin/AdminAnalytics";
import { AdminSettings } from "./pages/admin/AdminSettings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <CustomerLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "products", element: <ProductListPage /> },
          { path: "products/:id", element: <ProductDetailPage /> },
          { path: "cart", element: <CartPage /> },
          { path: "checkout", element: <RequireAuth><CheckoutPage /></RequireAuth> },
          { path: "profile", element: <RequireAuth><ProfilePage /></RequireAuth> },
          { path: "settings", element: <SettingsPage /> },
          { path: "payment-methods", element: <PaymentMethodsPage /> },
          { path: "orders", element: <RequireAuth><OrdersPage /></RequireAuth> },
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
        ],
      },
      {
        path: "admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "products", element: <AdminProductList /> },
          { path: "products/create", element: <AdminProductCreate /> },
          { path: "products/:id/edit", element: <AdminProductCreate /> },
          { path: "orders", element: <AdminOrders /> },
          { path: "customers", element: <AdminCustomers /> },
          { path: "analytics", element: <AdminAnalytics /> },
          { path: "settings", element: <AdminSettings /> },
        ],
      },
    ],
  },
]);
