import { BrowserRouter, Routes, Route } from "react-router-dom";

import RegisterForm from "./pages/auth/components/register-form/RegisterForm";
import LoginForm from "./pages/auth/components/login-form/LoginForm";

import Home from "./pages/home/Home";

import AuthLayout from "./pages/auth/layout/AuthLayout";

import Payment from "./pages/payment/Payment";

import { ClientProtectedRoute } from "./guards/ClientProtectedRoute";
import { SellerProtectedRoute } from "./guards/SellerProtectedRoute";

import Products from "./pages/home/products/components/Products";

import ProductsProvider from "./providers/ProductsProvider";
import AuthProvider from "./providers/AuthProvider";

import { ModalProvider } from "./providers/ModalProvider";

import ProductDetails from "./pages/home/products/components/ProductDetails";

import PaymentProviderProvider from "./providers/PaymentProviderProvider";

import OrdersProvider from "./providers/OrdersProvider";
import Orders from "./pages/home/orders/components/Orders";

import ClientsProvider from "./providers/ClientsProvider";
import Clients from "./pages/home/clients/components/Clients";

import OrderDetails from "./pages/home/orders/components/OrderDetails";

import DashboardProvider from "./providers/DashboardProvider";

import Settings from "./pages/home/settings/Settings";

import RouteNotFound from "./components/RouteNotFound";

import RecoverPassword from "./pages/recover-password/RecoverPassword";

import PaymentProviderNotFound from "./components/PaymentProviderNotFound";
import Store from "./pages/home/store/Store";
import StoreProvider from "./providers/StoreProvider";
import StoreProductDetail from "./pages/client/components/StoreProductDetail";
import HomeLayout from "./pages/home/layout/HomeLayout";
import ClientLayout from "./pages/client/layout/ClientLayout";
import ClientStore from "./pages/client/ClientStore";
import Cart from "./pages/client/components/Cart";
import ClientSettings from "./pages/client/components/ClientSettings";
import ClientOrders from "./pages/client/components/ClientOrders";
import Contact from "./pages/client/components/Contact";

function App() {
  return (
    <AuthProvider>
      <PaymentProviderProvider>
        <ProductsProvider>
          <OrdersProvider>
            <ClientsProvider>
              <DashboardProvider>
                <StoreProvider>
                  <ModalProvider>
                    <BrowserRouter>
                      <Routes>
                        {/* AUTH ROUTES */}
                        <Route path="/auth" element={<AuthLayout />}>
                          <Route path="register" element={<RegisterForm />} />
                          <Route path="login" element={<LoginForm />} />
                        </Route>

                        {/* PUBLIC ROUTES */}
                        <Route path="/payment" element={<Payment />} />

                        <Route
                          path="/recover-password/:token"
                          element={<RecoverPassword />}
                        />

                        {/* CLIENT ROUTES */}
                        <Route
                          path="/store/:storeSlug"
                          element={
                            <ClientProtectedRoute>
                              <ClientLayout />
                            </ClientProtectedRoute>
                          }
                        >
                          <Route index element={<ClientStore />} />
                          <Route
                            path="products/:id"
                            element={<StoreProductDetail />}
                          />
                          <Route path="cart" element={<Cart />} />
                          <Route path="settings" element={<ClientSettings />} />
                          <Route path="orders" element={<ClientOrders />} />
                          <Route path="contact" element={<Contact />} />
                        </Route>

                        {/* SELLER ROUTES */}
                        <Route
                          path="/home"
                          element={
                            <SellerProtectedRoute>
                              <HomeLayout />
                            </SellerProtectedRoute>
                          }
                        >
                          <Route index element={<Home />} />

                          <Route path="products" element={<Products />} />

                          <Route
                            path="products/:id"
                            element={<ProductDetails />}
                          />

                          <Route path="orders" element={<Orders />} />

                          <Route path="orders/:id" element={<OrderDetails />} />

                          <Route path="clients" element={<Clients />} />

                          <Route path="clients/:id" element={<Products />} />

                          <Route path="my-store" element={<Store />} />

                          <Route path="settings" element={<Settings />} />

                          <Route
                            path="payment-provider-not-found"
                            element={<PaymentProviderNotFound />}
                          />
                        </Route>

                        {/* 404 */}
                        <Route path="*" element={<RouteNotFound />} />
                      </Routes>
                    </BrowserRouter>
                  </ModalProvider>
                </StoreProvider>
              </DashboardProvider>
            </ClientsProvider>
          </OrdersProvider>
        </ProductsProvider>
      </PaymentProviderProvider>
    </AuthProvider>
  );
}

export default App;
