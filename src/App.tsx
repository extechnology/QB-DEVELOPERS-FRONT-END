import { Route, Routes, useLocation } from "react-router-dom"
import { lazy, Suspense, useEffect, useState } from "react"
import { Toaster } from "sonner"
import AOS from "aos";
import "aos/dist/aos.css";



const Landing = lazy(() => import("./Pages/Landing"))
const Auth = lazy(() => import("./Pages/Auth"))
const Footer = lazy(() => import("./Components/Footer"))
const Header = lazy(() => import("./Components/Header"))
const MainLoader = lazy(() => import("./Components/MainLoader"))
const SingleView = lazy(() => import("./Pages/SingleView"))
const HeroTwo = lazy(() => import("./Components/HeroTwo"))
const LiveImage = lazy(() => import("./Pages/LiveImages"))

function App() {

  const [Hide, sethide] = useState(false)


  const location = useLocation()


  // Hide Header and footer based on path
  useEffect(() => {

    if (location.pathname === "/") {

      sethide(true)


    } else {

      sethide(false)

    }


    // Aos
    AOS.init();

  }, [location])





  return (
    <>

      <Suspense fallback={<MainLoader />}>

        {!Hide && <Header />}

        <Routes>

          <Route path="/" element={<Auth />} />

          <Route path="/dashboard" element={<Landing />} />

          <Route path="/singleview" element={<SingleView />} />

          <Route path="/allprojects" element={<HeroTwo />} />

          <Route path="/live" element={<LiveImage />} />

        </Routes>

        {!Hide && <Footer />}

      </Suspense>


      <Toaster richColors position="top-center" />

    </>
  )
}

export default App
