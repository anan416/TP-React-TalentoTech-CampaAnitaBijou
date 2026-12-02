import './App.css'

import {Footer} from "./components/Footer/Footer";
import {ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import {Route, Routes} from "react-router-dom";
import {Inicio} from "./components/Inicio/inicio";
import {Form} from "./components/Form/Form";
import {VistaCarrito} from "./components/Carrito/VistaCarrito";
import {Login} from "./components/Login/Login";
import {PublicLayout} from "./components/Layout/PublicLayout";
import {AdminLayout} from "./components/Layout/AdminLayout";
import {Alta} from "./components/Alta/Alta";
import {ItemDetailContainer} from "./components/ItemDetailContainer/ItemDetailContainer";

function App() {

  return (
    <>
      <section className='letras'>
        <Routes>
          <Route element={<PublicLayout/>}>
            <Route path='/' element ={<Inicio/>}/>
            <Route path='/productos' element ={<ItemListContainer/>}/>
            <Route path='/contactos' element ={<Form/>}/>
            <Route path='/carrito' element ={<VistaCarrito/>}/>
            <Route path='/login' element ={<Login/>}/>
            <Route path="/productos/:id" element={<ItemDetailContainer/>}/>
          </Route>
          <Route element={<AdminLayout />}>
            <Route path="/altaProductos" element={<Alta/>} />
          </Route>
        </Routes>
      </section>
      <Footer />
    </>
  );
}

export default App
