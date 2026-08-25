"use client";

import { useState } from "react";

export default function CourseForm({ fetchCourses }) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    category: "",
    thumbnail: "",
    duration: "",
    language: "English",
    level: "Beginner",
    price: "",
    discountPrice: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "title") {
      setForm({
        ...form,
        title: value,
        slug: value
          .toLowerCase()
          .replaceAll(" ", "-")
          .replace(/[^\w-]+/g, ""),
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/course/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      alert("Course Added Successfully");

      setForm({
        title: "",
        slug: "",
        shortDescription: "",
        description: "",
        category: "",
        thumbnail: "",
        duration: "",
        language: "English",
        level: "Beginner",
        price: "",
        discountPrice: "",
      });

      fetchCourses();
    } else {
      alert(data.message);
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-10 rounded-2xl bg-white p-8 shadow-lg"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Add New Course
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Course Title"
          required
          className="rounded-lg border p-3"
        />

        <input
          name="slug"
          value={form.slug}
          readOnly
          className="rounded-lg border bg-gray-100 p-3"
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="rounded-lg border p-3"
        />

        <input
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="Duration (e.g. 3 Months)"
          className="rounded-lg border p-3"
        />

        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="rounded-lg border p-3"
        />

        <input
          name="discountPrice"
          type="number"
          value={form.discountPrice}
          onChange={handleChange}
          placeholder="Discount Price"
          className="rounded-lg border p-3"
        />

        <select
          name="level"
          value={form.level}
          onChange={handleChange}
          className="rounded-lg border p-3"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <select
          name="language"
          value={form.language}
          onChange={handleChange}
          className="rounded-lg border p-3"
        >
          <option>English</option>
          <option>Hindi</option>
        </select>

        <input
          name="thumbnail"
          value={form.thumbnail}
          onChange={handleChange}
          placeholder="Thumbnail URL"
          className="col-span-2 rounded-lg border p-3"
        />

        <textarea
          name="shortDescription"
          value={form.shortDescription}
          onChange={handleChange}
          placeholder="Short Description"
          rows={2}
          className="col-span-2 rounded-lg border p-3"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Full Description"
          rows={5}
          className="col-span-2 rounded-lg border p-3"
        />
      </div>

      <button
        disabled={loading}
        className="mt-6 rounded-lg bg-blue-600 px-8 py-3 font-bold text-white hover:bg-blue-700"
      >
        {loading ? "Saving..." : "Add Course"}
      </button>
    </form>
  );
}