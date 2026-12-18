import { useState } from "react"


const App = () => {
    const [arr,setArr]=useState(["React","Node","Js"])

  const handleadd =()=>{
    //   const copy=[...arr,"HTML"]
    //  setArr(copy)
      
     setArr((p)=>([...p,"HTML"]))
    }

  const handleupdate =()=>{
      const copy=[...arr]
       const updateprocess=copy.map((e,i)=i===1?"")


    return (
<>

<div>{arr.map((e, i) => (
  <div key={i}>
    <h3>{e}</h3>
  </div>
))}</div>
   
   
   <div>
    <button onClick={handleadd}>Add</button>
    <button onClick={handleupdate}>Update</button>
   </div>




</>
  )
}

export default App