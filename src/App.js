import { BrowserRouter, Routes, Route,useLocation} from "react-router-dom"
import Login from "./login"
import Sinup from "./sinup"
import Nav from "./nav"
import Pro from "./pro"
import Img from "./img"
import './App.css';

function App() {
    const loc=useLocation()
    const hideNavRoutes = ["/login", "/sinup"]
    const hideNav = hideNavRoutes.includes(loc.pathname);
    const hideimg=["/login","/sinup","/pro"]
    const hidei=hideimg.includes(loc.pathname) 
  return (
   
          <>
         
          {!hideNav && <Nav />}
          {!hidei && <Img/>}
          <Routes>
            <Route path="/login" element={<Login/>}/>
            <Route path="/sinup" element={<Sinup/>}/>
            <Route path="/pro" element={<Pro/>}/>
          </Routes>
          
          </>
  );
}

export default App;
