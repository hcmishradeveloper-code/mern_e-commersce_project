import './App.css';
import Footer from './conponent/Footer';
import Nav from './conponent/Nav';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SingUp from './conponent/SignUp';
import PrivateComponent from './conponent/PrivateComponent';
import Login from './conponent/Login';
import AddProduct from './conponent/AddProduct';
import ProductList from './conponent/ProductList';
import UpdateProduct from './conponent/UpdateProduct';
import Profile from './conponent/Profile';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Nav/>
      <Routes >
        <Route element={<PrivateComponent/>}>
        <Route path="/" element={<ProductList/>}/>
        <Route path="/add" element={<AddProduct/>}/>
        <Route path="/update/:id" element={<UpdateProduct/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/logout" element={<h1>Logout</h1>}/>
        </Route>
        <Route path="/signup" element = {<SingUp/>}/>
        <Route path="/login" element = {<Login/>}/>
      </Routes>
    </BrowserRouter>
    <Footer/>
    </div>
  );
}

export default App;
