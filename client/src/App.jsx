import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/footer";
import HomePage from "./components/Home";
import About from "./components/About";
import Skating from "./components/Skating";
import Shop from "./components/Shop";
import Contact from "./components/Contact";
import Register from "./components/register";
import Userregister from "./components/registerback";
import Update from "./components/userupdate";
import Login from "./components/login";
import Registervj from "./components/Registervj";
import ManageRegistervj from "./components/ManageRegistervj";
import Addbanner from "./components/Addbanner";
import Slider from "./components/Slider";
import Addnews from "./components/Addnews";
import Card from "./components/Card";
import Sidebar from "./components/Sidebar";
import Sidebarsb from "./components/Sidebarsb";
import Myprofile from "./components/Myprofile";
import ManageVjapproove from "./components/ManageVjapproove";
import ManageVjreject from "./components/ManageVjreject";
import VerifyOTP from "./components/VerifyOTP";
import ForgotPassword from "./components/ForgotPassword";
import Reset_password from "./components/Resetpassword";
import Banrules from "./components/Banrules";
import Back from "./components/Back";
import PageNotFound from "./components/PageNotFound";
import Adddocument from "./components/Adddocument";
import Linechart from "./components/Chart/Linechart";
import PieChartComponent from "./components/Chart/PieChart";
import Cardcount from "./components/Chart/Cardcount";
import AllChart from "./components/Chart/AllChart";
import Siderigth from "./components/Chart/Siderigth";
import Chat from "./components/Chat";
import Chatdoo from "./components/Chatdoo";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/register"
          element={
            <>
              <Header />
              <Register />
              <Footer />
            </>
          }
        />
        <Route
          path="/"
          element={
            <>
              <HomePage />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Header />
              <About />
              <Footer />
            </>
          }
        />
        <Route
          path="/skating"
          element={
            <>
              <Header />
              <Skating />
              <Footer />
            </>
          }
        />
        <Route
          path="/shop"
          element={
            <>
              <Header />
              <Shop />
              <Footer />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Contact />
            </>
          }
        />
        <Route
          path="/admin"
          element={
            <>
              <AllChart />
            </>
          }
        />
        <Route path="/updateuser/:id" element={<Update />} />
        <Route path="/loginpage" element={<Login />} />
        <Route path="/registervj" element={<Registervj />} />
        <Route path="/managevj" element={<ManageRegistervj />} />
        <Route
          path="/addbanner"
          element={
            <>
              <Addbanner />
            </>
          }
        />
        <Route path="/banner" element={<Slider />} />
        <Route path="/addnews" element={<Addnews />} />
        <Route path="/cardnews" element={<Card />} />
        <Route path="/sidebar" element={<Sidebar />} />
        <Route path="/sidebarsb" element={<Sidebarsb />} />
        <Route path="/myprofile" element={<Myprofile />} />
        <Route path="/managevjapprove" element={<ManageVjapproove />} />
        <Route path="/managevjreject" element={<ManageVjreject />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<Reset_password />} />
        <Route path="/banrules" element={<Banrules />} />
        <Route path="/background" element={<Back />} />
        <Route
          path="/adddocument"
          element={
            <>
              <Adddocument />
            </>
          }
        />
        <Route path="/dashbord/linechart" element={<Linechart />} />
        <Route path="/dashbord/pie" element={<PieChartComponent />} />
        <Route path="/dashbord/card" element={<Cardcount />} />
        <Route path="/dashbord/Allchart" element={<AllChart />} />
        <Route path="/dashbord/sic" element={<Siderigth />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/chatdoo" element={<Chatdoo />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
