
const Student = () => {
  return (
   <>
   <img src="./public/favicon.svg" alt="" />
   <Images/>
   </>
  )
}

export default Student

import { imageone } from "../assets/images/image1.jpg"
const Images =()=>{
    <>
   <img src={imageone} alt="Image One"/>
    </>
}