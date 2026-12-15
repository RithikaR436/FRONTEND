import { useNavigate } from "react-router-dom"


const Home = () => {
    const navigate =useNavigate()
    const handleClick=()=>{
        navigate("/Products")
    }


  return (
   <>
   <div className="flex justify-center items-center my-15 bg-gray-400 hover:shadow-lg hover:shadow-amber-400 rounded-2xl p-10">
    <button   className="bg-blue-300 rounded-2xl p-4 flex justify-center items-center"onClick={handleClick}> process</button>
    </div>
   </>
  )
}

export default Home