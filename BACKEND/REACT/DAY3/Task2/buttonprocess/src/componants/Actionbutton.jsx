

const Actionbutton = ({children,variant }) => {
  return (
    <>
    <button
      className={`rounded-lg px-4 py-2 font-bold text-white ${
        variant === "primary" ? "bg-blue-600" : "bg-red-600"
      }`}>
    
      {children}
    </button>
    </>
  )
}

export default Actionbutton