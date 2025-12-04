import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import OrderFlow from './components/OrderFlow';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <WhatsAppButton />
      <Routes>
        <Route path="/" element={
          <div className="pt-20">
            <Hero />
            <HowItWorks />
            <Services />
            <WhyChooseUs />
            <OrderFlow />
            <Footer />
          </div>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </div>
  );
}

export default App;
