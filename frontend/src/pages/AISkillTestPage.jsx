import { Outlet } from "react-router-dom"
import Navbar from "../aiSkillTest/components/Navbar"
import { ProgressProvider } from "../aiSkillTest/context/ProgressContext";

const AISkillTestPage = () => {
  return (
    <ProgressProvider>
      <div>
        <Navbar/>
        <Outlet/>
      </div>
    </ProgressProvider>
  )
}

export default AISkillTestPage