"use client";
import React from "react";

const About = () => {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-50 to-white dark:from-neutral-900 dark:to-black px-6">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          About <span className="text-indigo-500">Taskify AI</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Taskify AI is your smart companion for managing daily goals
          effortlessly. Powered by AI, it helps you stay organized, focused, and
          productive— from planning to completion.
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Built with Next.js, TailwindCSS, and CopilotKit for a seamless, modern
          user experience.
        </p>
      </div>
    </main>
  );
};

export default About;
