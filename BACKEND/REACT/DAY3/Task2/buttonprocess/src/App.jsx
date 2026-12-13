import Actionbutton from "./componants/Actionbutton.jsx"
import Delete from "./componants/Delete.jsx"
import Save from "./componants/Save.jsx"

const App = () => {
  return (
    <>
   <Actionbutton variant="primary">
        <Save parttwo="Save" />
         </Actionbutton>

       <Actionbutton variant="danger">
        <Delete partone="Delete" />
      </Actionbutton>
      
      
    </>
  )
}

export default App