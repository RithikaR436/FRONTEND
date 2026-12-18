import {useState} from "react"

const App = () => {
const[show,setShow] =useState(false)
    
  const handleclick = () => {
    setShow(!show)
  }

  return (
<>
<div>
  <h1>{show ?"Show Password":" "}</h1>
  <button className="bg-blue-200 rounded-2xl  border mx-2 my-2 p-3 w-40" onClick={handleclick}> Password</button>
</div>
</>
  )
}

export default App