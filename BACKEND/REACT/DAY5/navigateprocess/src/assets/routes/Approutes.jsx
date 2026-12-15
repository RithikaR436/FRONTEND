import {Routes,Route}  from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";


const Approutes = () => {
  return (
   <>
     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>

     </Routes>

   </>
  )
}

export default Approutes