
import './App.css';
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Navbar from './NAVBAR/Navbar';
import Home from './HOME/Home';
import Tourism from './TOURISM/Tourism';
import About from './ABOUT/About';
import Contact from './CONTACT/Contact';
import RegisterPage from './RegisterPage/RegisterPage';



//import CrudOpe from './CrudOperations/CrudOpe';
import CrudOPe from'./CrudOperations/CrudOpe'
import Galery from './Galery/Galery';
import Profile from './PROFILE/Profile';
import Packages from './Packages/Packages';
import Review from './Review/Review';
import LoginForm from './LoginForm/LoginForm';

import Paris from './Packages/Paris/Paris';
import Grandcanyon from './Packages/GrandCanyon/Grandcanyon';
import Santorini from './Packages/Santorini/Santorini';
import Goa from './Packages/Goa/Goa';
import Benguluru from './Packages/Benguluru/Benguluru';
import Korea from './Packages/Korea/Korea';


function App() {
  return (
   <>
   
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/Home" element={<Home/>}></Route>
    <Route path="/Packages" element={<Packages/>}></Route>
    <Route path="/Tourism" element={<Tourism/>}></Route>
    <Route path="/About" element={<About/>}></Route>
    <Route path="/Contact" element={<Contact/>}></Route>
    <Route path="/RegisterPage" element={<RegisterPage/>}></Route>
    
    
    
    {/*<Route path="/CrudOpe" element={<CrudOpe/>}></Route>*/}

    <Route path="Galery" element={<Galery/>}></Route>
    <Route path="Profile" element={<Profile/>}></Route>
    <Route path='CrudOpe' element={<CrudOPe/>}></Route>
    <Route path="Review" element={<Review/>}></Route>
    <Route path="LoginForm" element={<LoginForm/>}></Route>
    


    <Route path="Paris" element={<Paris/>}></Route>
    <Route path="Grandcanyon" element={<Grandcanyon/>}></Route>
    <Route path="Santorini" element={<Santorini/>}></Route>
    <Route path="Benguluru" element={<Benguluru/>}></Route>
    <Route path="Goa" element={<Goa/>}></Route>
    <Route path="Korea" element={<Korea/>}></Route>

    
    
    
    
   </Routes>
   </BrowserRouter>
   </>
  );
}

export default App;
