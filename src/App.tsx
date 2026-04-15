import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterForm from "./pages/auth/components/register-form/RegisterForm";
import LoginForm from "./pages/auth/components/login-form/LoginForm";
import HomeLayout from "./pages/home/layout/HomeLayout";
import Home from "./pages/home/Home";
import AuthLayout from "./pages/auth/layout/AuthLayout";
import Payment from "./pages/payment/Payment";
import { ProtectedRoute } from "./pages/home/ProtectedRoute";
import Products from "./pages/home/products/components/Products";
import ProductsProvider from "./providers/ProductsProvider";
import AuthProvider from "./providers/AuthProvider";
import { ModalProvider } from "./providers/ModalProvider";
import ProductDetails from "./pages/home/products/components/ProductDetails";
import PaymentProviderProvider from "./providers/PaymentProviderProvider";
import Store from "./pages/home/store/Store";

function App() {
  return (
    <AuthProvider>
      <PaymentProviderProvider>
        <ProductsProvider>
          <ModalProvider>
            <BrowserRouter>
              <Routes>
                <Route>
                  <Route path="/auth" element={<AuthLayout />}>
                    <Route path="register" element={<RegisterForm />} />
                    <Route path="login" element={<LoginForm />} />
                  </Route>
                  <Route path="/payment" element={<Payment />} />
                  <Route
                    path="/home"
                    element={
                      <ProtectedRoute>
                        <HomeLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<Home />} />
                    <Route path="products" element={<Products />} />
                    <Route path="products/:id" element={<ProductDetails />} />
                    <Route path="orders" element={<Products />} />
                    <Route path="orders/:id" element={<Products />} />
                    <Route path="customers" element={<Products />} />
                    <Route path="customers/:id" element={<Products />} />
                    <Route path="my-store" element={<Store />} />
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
          </ModalProvider>
        </ProductsProvider>
      </PaymentProviderProvider>
    </AuthProvider>
  );
}

export default App;
