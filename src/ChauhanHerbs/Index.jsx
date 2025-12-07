// import React from "react";
// import "./index.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import Store from "./Store";
// import NaturalGroceries from "./NaturalGroceries";
// import Testimonal from "./Testimonal";
// import Sloggen from "./Sloggen";
// import CartGif from "./CartGif";
// import Aboutus from "./Aboutus";
// import Card1 from "./Card1";
// import Card2 from "./Card2";
// import Card3 from "./Card3";
// import Card4 from "./Card4";
// import Footer from "./Footer";
// import ContactForm from "./ContactForm";
// // import Logofile from "./Logofile";
// const Index = () => {
//   return (
//     <div>
//       <nav className="shadow-sm d-flex justify-content-start gap-1 align-items-center text-dark shadow-sm" id="navbar-first">
//         <div className="left-side d-flex gap-1 align-items-center">
//           <img
//             src="./HerbsLogo.png"
//             alt="Loading logo..."
//             height={"80px"}
//           ></img>
//           <h2 className="text-success fw-bold gap-1">Chauhan</h2>
//           <h2 className="text-primary fw-bold">Herbs</h2>
//         </div>
//         <div className="alink d-flex gap-5 ms-5">
//           <a
//             href=""
//             className=" nav-link-custom text-decoration-none text-black fw-semibold"
//           >
//             {" "}
//             Home
//           </a>
//           <a
//             href=""
//             className=" nav-link-custom  text-decoration-none text-black fw-semibold"
//           >
//             {" "}
//             Store{" "}
//           </a>
//           <a
//             href="#"
//             className=" nav-link-custom text-decoration-none text-black fw-semibold"
//           >
//             Natural Groceries{" "}
//           </a>
//           <a
//             href="#"
//             className=" nav-link-custom text-decoration-none text-black fw-semibold"
//           >
//             {" "}
//             About us
//           </a>
//           <a
//             href="#"
//             className=" nav-link-custom  text-decoration-none text-black fw-semibold"
//           >
//             {" "}
//             Contact
//           </a>
//         </div>
//         <div>
//           <div className="input-group   ">
//             <input
//               type="text"
//               className="form-control "
//               placeholder="Search..."
//               style={{ marginLeft: "150px" }}
//             />
//             <span
//               className="search text-white input-group-text bi bi-search "
//               id="basic-addon1"
//             ></span>
//           </div>
//         </div>
//         <div className=" d-flex ms-5 align-items-center ">
//           <div className="bi bi-person-fill iconicp ms-4 fs-2"> </div>
//           <div className="bi bi-cart-dash-fill iconicc ms-5 me-4 fs-2"></div>
//         </div>
//       </nav>

//       <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
//   <div className="carousel-inner">
//     <div className="carousel-item active">
//       <img src="/HerbsImage.png" className="d-block w-100" alt="Herbs Banner" style={{ height: "600px" }} />
//     </div>
//     <div className="carousel-item">
//       <img src="/GheeProduct.png" className="d-block w-100" alt="Ghee Product" style={{ height: "600px" }} />
//     </div>
//     <div className="carousel-item">
//       <img src="/faceIngredients.png" className="d-block w-100" alt="Face Ingredients" style={{ height: "600px" }} />
//     </div>
//     <div className="carousel-item">
//       <img src="/HoneyImage.png" className="d-block w-100" alt="Honey Image" style={{ height: "600px" }} />
//     </div>
//   </div>
//   <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
//     <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//     <span className="visually-hidden">Previous</span>
//   </button>
//   <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
//     <span className="carousel-control-next-icon" aria-hidden="true"></span>
//     <span className="visually-hidden">Next</span>
//   </button>
// </div>

//       <div>
//         <div className="running-line">
//           <div className="ticker">
//             <p>
//               🌱 Welcome to <strong>Chauhan Herbs</strong> — Your trusted source
//               for 100% Natural & Ayurvedic Products | 🌿 Fresh Herbs | ☕
//               Organic Tea | 🌸 Essential Oils | 💚 Wellness for Every Home!
//             </p>
//           </div>
//         </div>
//       </div>
    
//       <Store></Store>
//       <Card1></Card1>
//       <Card2></Card2>
//       <Card3></Card3>
//       <Card4></Card4>
//       <NaturalGroceries></NaturalGroceries>
//       <Testimonal/>
//       <Sloggen/>
//       <CartGif></CartGif>
//       <Aboutus></Aboutus>
//       {/* <Logofile></Logofile> */}
//       <ContactForm/>
//       <Footer></Footer>
//     </div>
//   );
// };

// export default Index;


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Store from "./Store";
import NaturalGroceries from "./NaturalGroceries";
import Testimonal from "./Testimonal";
import Sloggen from "./Sloggen";
import CartGif from "./CartGif";
import Aboutus from "./Aboutus";
import Card1 from "./Card1";
import Card2 from "./Card2";
import Card3 from "./Card3";
import Card4 from "./Card4";
import ContactForm from "./ContactForm";
function Index() {
  return (
    <div>
      <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/HerbsImage.png" className="d-block w-100" alt="Herbs Banner" style={{ height: "600px" }} />
          </div>
          <div className="carousel-item">
            <img src="/GheeProduct.png" className="d-block w-100" alt="Ghee Product" style={{ height: "600px" }} />
          </div>
          <div className="carousel-item">
            <img src="/faceIngredients.png" className="d-block w-100" alt="Face Ingredients" style={{ height: "600px" }} />
          </div>
          <div className="carousel-item">
            <img src="/HoneyImage.png" className="d-block w-100" alt="Honey Image" style={{ height: "600px" }} />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      <div className="running-line">
        <div className="ticker">
          <p>
            🌱 Welcome to <strong>Chauhan Herbs</strong> — Your trusted source for 100% Natural & Ayurvedic Products |
            🌿 Fresh Herbs | ☕ Organic Tea | 🌸 Essential Oils | 💚 Wellness for Every Home!
          </p>
        </div>
      </div>
     <Store></Store>
     <NaturalGroceries></NaturalGroceries>
     <Testimonal></Testimonal>
     <Sloggen></Sloggen>
     <CartGif></CartGif>
     <Aboutus></Aboutus>
     <Card1></Card1>
     <Card2></Card2>
     <Card3></Card3>
     <Card4></Card4>
    <ContactForm></ContactForm>
    </div>
  );
}

export default Index;
