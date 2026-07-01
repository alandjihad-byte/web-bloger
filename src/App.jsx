import { BrowserRouter , Routes , Route } from "react-router-dom";
import Home from './screens/Home';
import View from './screens/View';
import Register from './screens/Register';
import Login from './screens/Login';
import Profile from './screens/profile';

function App(){
  return(
    <div>
      <BrowserRouter>
      <Routes>
      <Route path = "/" element={<Home/>}/>
      <Route path = "/item/:id" element={<View/>}/>
      <Route path = "/register" element={<Register/>}/>
      <Route path = "/login" element={<Login/>}/>
       <Route path = "/profile" element={<Profile/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App;