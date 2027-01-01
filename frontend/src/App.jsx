// import React from "react";
import{Route, Routes} from "react-router-dom"
import Home from "../src/pages/Home"
import About from "../src/pages/About"
import SignIn from "../src/pages/SignIn"
import SignUp from "../src/pages/SignUp"
import NotFound from "../src/pages/NotFound"
import Header from "../src/components/Header"
function App() {
  return (
    <>
    <Header />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/sign-in" element={<SignIn />} />
    <Route path="/sign-up" element={<SignUp />} />
    <Route path="*" element={<NotFound />} />

    </Routes>
    </>
  );
}

export default App;
