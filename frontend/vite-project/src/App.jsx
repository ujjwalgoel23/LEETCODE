import { Route,Routes } from "react-router";
import HomePage from "./pages/homepage";
import SignUp from "./pages/signup";
import Login from "./pages/login";

function App(){
  return(
    <>
    <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/signup" element={ <SignUp/>}></Route>
    </Routes>
    </>
  )
}

export default App;