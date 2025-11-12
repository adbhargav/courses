import React from "react";
import { Link } from "react-router-dom";

const ignitePrograms = [
  {
    title: "Data Science & AI",
    description:
      "Master data analysis, machine learning, and artificial intelligence through hands-on projects and expert guidance.",
    image: "/datascience.jpg",
  },
  {
    title: "Salesforce",
    description:
      "Learn Salesforce development and administration with practical, industry-relevant assignments and certification prep.",
    image: "/salesforce.jpg",
  },
  {
    title: "Java Full Stack",
    description:
      "Become a full-stack developer with strong backend (Java, Spring Boot) and frontend (React, JS) skills.",
    image: "/javafullstack.jpg",
  },
  {
    title: "Web Development",
    description:
      "Build modern, responsive websites with HTML, CSS, JavaScript, React, and Node.js — from scratch to deployment.",
    image: "/webdevelopment.jpg",
  },
  {
    title: "UI/UX Design",
    description:
      "Learn design thinking, user research, and prototyping tools like Figma to create engaging digital experiences.",
    image: "/uiux.jpg",
  },
  {
    title: "Software Testing (Manual + Automation)",
    description:
      "Gain expertise in manual testing, Selenium automation, and QA tools to ensure quality software delivery.",
    image: "/softwaretesting.jpg",
  },
];

const IgniteProgram = () => {
  return (
    <div className="bg-white text-black py-16 px-6 md:px-20">
      <h1 className="text-4xl font-bold text-center mb-10">
        Ignite Programs 🔥
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Our Ignite Programs are designed for fast-tracked career growth — guided
        by mentors, structured learning, and real-world projects.
      </p>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
        {ignitePrograms.map((program, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-2 duration-300"
          >
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-3">{program.title}</h2>
              <p className="text-gray-700 text-sm mb-4">{program.description}</p>
              <Link to="/contact" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                Enquire Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IgniteProgram;
