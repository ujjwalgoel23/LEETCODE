import { Route,Routes, Navigate  } from "react-router";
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
 },[dispatch]);
 
  return(
    <>
    <Routes>
      <Route path="/" element={ isAuthenticated ? <HomePage/>: <Navigate to="/signup"/>}></Route>
      <Route path="/login" element={ isAuthenticated? <Navigate to="/" />:<Login/>}></Route>
      <Route path="/signup" element={ isAuthenticated? <Navigate to="/" />:<SignUp/>}></Route>
    </Routes>
    </>
  )
}

export default App;