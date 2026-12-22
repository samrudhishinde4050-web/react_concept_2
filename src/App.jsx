import AxiosCrud from "./components/AxiosCrud"
import AxiosExample from "./components/AxiosExample"
import AxiosPost from "./components/AxiosPost"
import Dashborad from "./components/Dashborad"
import DashboradProp from "./components/DashboradProp"
import Navbar from "./components/Navbar"
import SessionDemo from "./components/SessionDemo"
import SesstionLoginLogout from "./components/SesstionLoginLogout"
import TodoLocalStorage from "./components/TodoLocalStorage"
import { CartProvider } from "./context/CardContext"
import { UserContext } from "./context/UserContext"
import Products from "./components/Product";
import UseMemoExample from "./components/UseMemoExample"


function App() {
const username ="Samrudhi";
  return (
    <>
      <h1>Welcome</h1>
      {/* <AxiosExample/>
      <AxiosPost/> */}
      {/* <AxiosCrud/> */}
      {/* <TodoLocalStorage/>
      <SessionDemo/>
      <SesstionLoginLogout/> */}
       
       {/* <DashboradProp/> */}

       {/* <CartProvider>
       <div>
        <Navbar/>
        <hr />
        <Product/>
        <hr />
        <card/>

       </div>
       </CartProvider> */}
       <UseMemoExample/>

 
  </>
  )
}

export default App
