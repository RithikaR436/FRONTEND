import Home from "../componants/Home";
import About from "../componants/About";
import Contact from "../componants/Contact";
import Student from "../componants/Student"

import { Routes, Route } from "react-router-dom";   

const Approutes = () => {
  return (
    <>
  
    <Routes >
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/student" element={<Student />} />
    </Routes>
    </>
  )
}

export default Approutes