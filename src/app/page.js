"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    category: "",
  });
  const [editingId, setEditingId] = useState(null);

  // ✅ GET
  useEffect(() => {
    axios
      .get("/api/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ ADD or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // UPDATE
        const res = await axios.put(`/api/courses/${editingId}`, form);
        setCourses(courses.map((c) => (c.id === editingId ? res.data : c)));
        setEditingId(null);
      } else {
        // CREATE
        const res = await axios.post("/api/courses", form);
        setCourses([...courses, res.data]);
      }
      setForm({ name: "", description: "", price: 0, category: "" });
    } catch (err) {
      console.error("Saqlashda xatolik:", err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/courses/${id}`);
      setCourses(courses.filter((c) => c.id !== id));
    } catch (err) {
      console.error("O‘chirishda xatolik:", err);
    }
  };

  // ✅ EDIT bosilganda formaga ma'lumotni solish
  const handleEdit = (course) => {
    setEditingId(course.id);
    setForm({
      name: course.name,
      description: course.description,
      price: course.price,
      category: course.category,
    });
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Mahsulotlar ro‘yxati</h1>

      {/* Forma */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="Nomi"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="Tavsif"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="number"
          placeholder="Narxi"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="Kategoriya"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Yangilash" : "Qo‘shish"}
        </button>
      </form>

      {/* Kurslar ro‘yxati */}
      <ul className="space-y-2">
        {courses.map((c) => (
          <li
            key={c.id}
            className="bg-white shadow rounded p-3 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-gray-500">{c.description}</p>
              <p className="text-green-600">{c.price} so‘m</p>
              <p className="text-sm text-gray-400">{c.category}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(c)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
