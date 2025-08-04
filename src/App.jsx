import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddProduct from './pages/AddProduct';
import Products from './pages/Products';
import FirstPage from "./components/FirstPage";
import MyProducts from './pages/MyProducts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/products" element={<Products />} />
		<Route path="/myproducts" element={<MyProducts />} />
        {/* بقیه مسیرها */}
      </Routes>
    </Router>
  );
}

export default App;
