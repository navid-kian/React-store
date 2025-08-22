import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout";
import ProductsPage from "./Pages/ProductsPage";
import DetailsPage from "./Pages/DetailsPage";
import CheckOutPage from "./Pages/CheckOutPage";
import PageNotFound from "./Pages/404";
import ProductProvider from "./context/ProductContext";
import CartProvider from "./context/CartContext";
function App() {
  return (
    <CartProvider>
      <ProductProvider>
        <Layout>
          <Routes>
            <Route index="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<DetailsPage />} />
            <Route path="/checkout" element={<CheckOutPage />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route />
          </Routes>
        </Layout>
      </ProductProvider>
    </CartProvider>
  );
}

export default App;
