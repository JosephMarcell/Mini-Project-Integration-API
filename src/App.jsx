import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { footerLinks, navLinks, socialIcons } from './data/marketplace.js'
import HomePage from './pages/HomePage.jsx'
import { AllProducts } from './pages/AllProducts.jsx'
import { ProductDetailPage } from './pages/ProductDetailPage.jsx'
import { RegisterPage } from './pages/RegisterPage.jsx'
import { LoginPage } from './pages/LoginPage.jsx'
import { UsersPage } from './pages/UsersPage.jsx'
import { UserDetailPage } from './pages/UserDetailPage.jsx'

function App() {
  return (
    <>
      <Header logo="/assets/logo.svg" navLinks={navLinks} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/all-product" element={<AllProducts />} />
        <Route path="/all-product/:id" element={<ProductDetailPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/:id"
          element={
            <ProtectedRoute>
              <UserDetailPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>

      <Footer links={footerLinks} socialIcons={socialIcons} />
    </>
  )
}

export default App
