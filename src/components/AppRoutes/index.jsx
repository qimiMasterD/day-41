import { HashRouter as Router, Routes, Route } from "react-router";
import ProductList from "../../pages/ProductList";
import ProductDetail from "../../pages/ProductDetail";
import Loading from "../Loading";

// Pages

function AppRoutes() {
    return (
        <Router>
            <Loading />
            <Routes>
                <Route path="/products" element={<ProductList />} />
                <Route
                    path="/products/:slug"
                    element={<ProductDetail />}
                ></Route>
            </Routes>
        </Router>
    );
}

export default AppRoutes;
