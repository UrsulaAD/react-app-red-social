import { Login } from "./pages/login/Login";
import { Register } from "./pages/register/Register";
import {
  createBrowserRouter,
  RouterProvider,
    Route,
    Outlet,
    Navigate,
} from "react-router-dom";
import { Navbar } from "./components/navbar/Navbar";
import { LeftBar } from "./components/leftBar/LeftBar";
import { RightBar } from "./components/rightBar/RightBar";
import { Home } from "./pages/home/Home";
import { Profile } from "./pages/profile/Profile";
import { useContext } from "react";
import { AuthContext } from "./components/context/authContext";

function App() {

      const currentUser = useContext(AuthContext);
      
      const Layout = () =>{
        return(
          <div>
            <Navbar/>
            <div style={{display: "flex"}}>
              <LeftBar></LeftBar>
              <div style={{flex: 6}}>
              <Outlet></Outlet>
              </div>
              {/* El componente Outlet es una herramienta de la librería 
              React Router (versión 6 en adelante) que funciona como un 
              marcador de posición (placeholder) para renderizar rutas 
              anidadas. Su función principal es permitir que un componente 
              de "diseño" o "padre" (Layout) mantenga elementos fijos 
              (como una barra de navegación o un pie de página) mientras 
              cambia dinámicamente el contenido central según la URL */}
              <RightBar></RightBar>
            </div>
          </div>
        );
      };

    const ProtectedRoute = ({children}) =>{
        if(!currentUser){
          return <Navigate to ="/login"></Navigate>
        }else{
          return children;
        }
    }

    const router = createBrowserRouter([
      {
        path:"/",
        element: <ProtectedRoute><Layout/></ProtectedRoute>,
        children: [
          {
          path:"/",
          element: <Home/>
        }, 
        {
          path:"/profile/:id",
          element: <Profile/>
        }]
      },
      {
        path: "/login",
        element: <Login/>
      },
      {
        path: "/register",
        element: <Register/>
      }

    ])

  return (
  <div>
   <RouterProvider router={router}/>
  </div>
);
}

export default App;
