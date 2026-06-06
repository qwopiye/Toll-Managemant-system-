import './App.css';
import { BrowserRouter ,Routes,Route} from "react-router";

import Froms from './From'
import TollPaymentForm from './Payment';
import Navbar from './component/Navbar'
import Toll from './Toll';
import Report from "./Report/indes";
function App() {

  return (
 <div className='App-header'>
   <BrowserRouter>

    <Navbar/>
      <Routes>
        
         <Route path="/home" element={<Toll/>}/>
         <Route path="/registration" element={<Froms/>}/>
         <Route path="/payment" element={<TollPaymentForm/>}/>
         <Route path="/report" element={<Report/>}/>
       </Routes>
   </BrowserRouter>

 </div>
    
  );
}

export default App;
