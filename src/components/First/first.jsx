// import { Second } from "./second";

// export function First(props){
//     return(
//         <Second {...props}/>
//     )
    
// }


export function getImageUrl(imageId, size = 's') {
  return (
    'https://i.imgur.com/' +
    imageId +
    size +
    '.jpg'
  );
}
