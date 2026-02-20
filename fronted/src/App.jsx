import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import MyResultpage from "./pages/MyResultPage";

// Private protected route 
// after the login you can only access here my result page for thr user find it
function RequireAuth({children}){
  const isLoggedIn=Boolean(localStorage.getItem ("authToken"))// return the value of true and false // so it will search from the local storage get item and token}
  const location=useLocation();
  if(!isLoggedIn){
    return <Navigate to="/login" state={{from: location}} replace/>;
  }
  return children;
}
const App=()=>{
  return(
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
           <Route path="/signup" element={<Signup></Signup>}></Route>
           <Route path="/result" element={
            <RequireAuth>
              <MyResultpage></MyResultpage>
            </RequireAuth>
           }>
          
           </Route>
           </Routes>
      

  )
}
export default App;