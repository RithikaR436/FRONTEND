import Card from "./componants/Card.jsx";
import Studentdetail from "./componants/Studentdetail.jsx"
import Timing from "./componants/Timing.jsx"

const App = () => {
  return (
<> 
<Card>
  <Studentdetail title="Rithika" work="Mern Stack"/>
  <Timing Time="12 PM to 2 PM"/>
  </Card>
</>
  )
}

export default App