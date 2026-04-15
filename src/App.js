import { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function App() {
  const [name, setName] = useState("");

  const saveData = async () => {
    try {
      await addDoc(collection(db, "appointments"), {
        name: name,
        status: "booked",
        createdAt: new Date()
      });

      alert("Saved to Firebase ✅");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Book Appointment</h2>

      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={saveData}>Save</button>
    </div>
  );
}

export default App;