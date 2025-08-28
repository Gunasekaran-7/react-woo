 
 
// import { ProductUpdateForm } from '../components/CreateProduct/productupdateform';
// export const Practice = () => {
  
     
//  const onUpdate = async (updatedProduct) => {

 
 
//   try {
//     const response = await fetch('http://localhost:5000/products', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(updatedProduct),
//     });
//     if (!response.ok) {
//          throw new Error(`Update failed with status ${response.status}`);
//     }
//     const data = await response.json();
//     // Update local state or refetch products
//     console.log('Product updated:', data);
//   } catch (error) {
//     console.error(error);
//   }
// };


//   return (
//     <div>
//        < ProductUpdateForm onUpdate ={onUpdate} />
//     </div>
//   );
// }

 
 
 


 
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";  // adjust path to your firebase config file

export const Practice = () => {

  const addUser = async () => {

    console.log(db);
    try {
      const docRef = await addDoc(collection(db, "users"), {
        name: "John Doe",
        email: "john@example.com",
        createdAt: new Date(),
      });
      alert("User added with ID: " + docRef.id);
    } catch (error) {
      console.error("Error adding user: ", error);
      alert("Failed to add user: " + error.message);
    }
  };

  return (
    <div>
      <h1>Firebase Connected</h1>
      <button onClick={addUser}>Add User</button>
    </div>
  );
};
