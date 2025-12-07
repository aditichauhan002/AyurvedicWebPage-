// import { useState,useEffect } from "react";

// function DataFetcher(){
//   const [users,setUsers]=useState([])
//   useEffect(()=>{
//     let isActive=true;

//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res=>res.json())
//     .then(data=>{
//       if(isActive) setUsers(data);
//     });
//     return ()=>(isActive=false);
//   },[]);

//   return(
//     <ul>
//       {users.map(u=><li key={u.id}>{u.name}</li>)}
//     </ul>
//   );
// }

// export default DataFetcher();