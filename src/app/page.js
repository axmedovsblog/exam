"use client";
import axios from 'axios'

import { useEffect, useState } from 'react'


export default  function Home() {
  const [courses, setCourses] = useState([]);
  const [name , setName ] = useState("");
  const [description , setDescription ] = useState("");
  const [price , setPrice ] = useState("");
  const [category,setCategory] = useState("");
 
  useEffect(() => {
    axios.get("/api/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmitProduct = async (e) =>{
    e.preventDefault();
    try {
      await axios.post("/api/courses", {
        name,
        description,
        price,
        category
      })
    } catch (error) {
      console.log(error);
      alert("Error adding product")
    }
  }

  return (
    <main>
      <form onSubmit={handleSubmitProduct}>
       <input
        type="text" 
        placeholder='Mahsulot nomi'
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <input
         type="text"  
         placeholder='Mahsulot tavsifi'
         value={description}
         onChange={(e) => setDescription(e.target.value)}

        />
        <input
         type="number" 
         placeholder='Mahsulot narxi'
         value={price}
         onChange={(e) => setPrice(Number(e.target.value))}
         />
         <input 
         type="text"
         placeholder='Mahsulot kategoriyasi'
         value={category}
         onChange={(e) => setCategory(e.target.value)}
          />
          <button type='submit'>
            Mahsulot qo'shish
          </button>
    </form>
       <ul className="space-y-2">
        {courses.map((c) => (
          <li key={c.id} className="bg-white shadow rounded p-3">
            <p className="font-semibold">{c.name}</p>
            <p className="text-gray-500">{c.description}</p>
            <p className="text-green-600">{c.price} so‘m</p>
            <p className="text-sm text-gray-400">{c.category}</p>
          </li>
        ))}
      </ul>
    </main>
    
    
  );
}
