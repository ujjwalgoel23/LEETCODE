import { Route,Routes } from "react-router";
import HomePage from "./pages/homepage";
import SignUp from "./pages/signup";
import Login from "./pages/login";
import {checkAuth} from "./authSlice";
import { useDispatch,useSelector } from "react-redux";
import { useEffect } from "react";



function App(){
  
 const {isAuthenticated}= useSelector((state)=>state.auth);
 const dispatch= useDispatch();

 useEffect(()=>{
  dispatch(checkAuth());
 },[isAuthenticated]);
 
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