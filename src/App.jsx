import "./fanta.css"
import "./index.css"
import Layout from "./components/Layout.jsx"  
import Hero  from "./components/Hero.jsx"
import Stats from "./components/Stats.jsx"
import Authentication from "./components/Authentication.jsx"
import History from "./components/History.jsx"
import CoffeeForm from "./components/CoffeeForm.jsx"
import { useAuth } from "./context/Context.jsx"
function App() {
  const{globalUser,isLoading,globalData}= useAuth()
  const authdone=globalUser
  const isData=globalData && !!Object.keys(globalData||{}).length 
  const Loading= isLoading 
  const content =(
  <>
  <Stats/>
  <History/>
  </>
  )
  return (
  <><Layout>
  <Hero/> 
   <CoffeeForm authdone={authdone}/>
   {authdone&& isLoading &&(
    <p>Loading data..</p>
   )}
   {(authdone&&isData)&&(content) }
   </Layout>
  </> 
   
  )
}

export default App
