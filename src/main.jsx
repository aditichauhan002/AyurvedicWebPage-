// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// // import './index.css'
// // import App from './App'
// import Counter from './Personal/Counter'
// import ApiDataFetcher from './Personal/ApiDataFetcher'
// import ChangeTitle from './Personal/ChangeTitle'
// import Debounce from './Personal/Debounce'
// import Bmi from './BMI calculator/Bmi'
// import Emi from './EMI Calculator/Emi'
// // import Index from './ChauhanHerbs'
// import Login from './ChauhanHerbs/Login'
// import SignUp from './ChauhanHerbs/SignUp'
// import App from "./App.jsx";
// createRoot(document.getElementById('root')).render(
//       // <ApiDataFetcher/>
//       // <ChangeTitle/>
//       // <Debounce/>
//       // <Bmi/>
//       // <Emi/>
//       // <Index/>
//       // <Login/>
//       // <SignUp/>
//      < App/>

// )

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./ChauhanHerbs/App.jsx"; // ✅ Correct folder structure
import { BrowserRouter } from "react-router-dom";
import Footer from "./ChauhanHerbs/Footer.jsx";
import { CartProvider } from "./ChauhanHerbs/CartContext.jsx";
import Bubbling from "./bubbling.jsx";
import Debouncing from "./debouncing.jsx";
// import Debouncing from './Debouncing.jsx';
// import UseCallback from "./useCallback.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <CartProvider>
      <App />
    </CartProvider>
  </BrowserRouter>
    
  // <UseCallback/>
  // <Bubbling/>
  // <Debouncing/>
);
