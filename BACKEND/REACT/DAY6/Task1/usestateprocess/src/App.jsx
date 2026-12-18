import { use, useState } from "react"


const App = () => {
   const[process,setProcess]=useState(0)
  

  const handleclick=()=>{
       setProcess(process+1)
  }

  const  handleincrease =()=>{
    setProcess(process-1)
  }
  const handlereset =()=>{
    setProcess(0)
  
  }
  return (

    <>
    <div className="flex justify-center items-center flex-wrap gap-20 my-10">
      <h1 className="border p-2">{process}</h1>
      <button className="bg-blue-300 rounded w-30 p-2" onClick={handleclick}>Increament</button>
      <button className="bg-blue-300 rounded w-30 p-2" onClick={handleincrease}>Decrement</button>
       <button className="bg-blue-300 rounded w-30 p-2" onClick={handlereset}>Reset</button>
    </div>

    </>
  )
}

export default App