import mobilePattern from "./assets/images/background-pattern-mobile.svg"
import desktopPattern from "./assets/images/background-pattern-desktop.svg"
import Accordion from "./component/Accordion"
function App() {

  return (
    <>
        <div className="relative h-screen bg-Purple-100 ">
            <img src={mobilePattern} alt="" className="absolute desktop:hidden z-0 top-0 left-0"/>
            <img src={desktopPattern} alt="" className="absolute w-full hidden desktop:block z-0 top-0 left-0"/>

            <Accordion/>
        </div>

    </>
  )
}

export default App
