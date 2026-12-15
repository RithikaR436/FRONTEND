import { useNavigate } from "react-router-dom"


const Products = () => {
    const navigate =useNavigate()
    const handleClick=(id)=>{
        navigate(id)
    }
  return (
    <>
    <div className="flex justify-center items-center  my-15 bg-gray-400 hover:shadow-lg hover:shadow-amber-400 rounded-2xl p-10 ">
    <button className="bg-purple-300 rounded-2xl p-4 flex justify-center items-center" onClick={()=>handleClick(-1)}> Back the page</button>
    </div>
    
    </>
  )
}

export default Products