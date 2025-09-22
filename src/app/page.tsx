"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 to-teal-600 text-white font-sans flex flex-col">
      <header className="bg-teal-800 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setActivePage("home")} className={`${activePage === "home" ? "border-b-2 border-white" : "text-gray-200"} hover:text-white`}>🏠 Home</button>
          <button onClick={() => setActivePage("about")} className={`${activePage === "about" ? "border-b-2 border-white" : "text-gray-200"} hover:text-white`}>ℹ️ About</button>
          <button onClick={() => setActivePage("contact")} className={`${activePage === "contact" ? "border-b-2 border-white" : "text-gray-200"} hover:text-white`}>📞 Contact</button>
        </nav>
      </header>

      <main className="flex-1 pt-28 px-6">
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold">Welcome to Abdul Rehman’s World</h1>
            <p className="text-lg text-gray-200">Fresh teal gradient theme.</p>
            <img 
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
              alt="Coding desk"
              className="mx-auto rounded-2xl shadow-2xl w-128 max-w-3xl"
            />
          </section>
        )}
        {activePage === "about" && <div className="text-center">About Abdul Rehman - Passionate Programmer</div>}
        {activePage === "contact" && <div className="text-center">📧 abdulrehmanbhatti976@gmail.com | 📞 345 8229007</div>}
      </main>
    </div>
  )
}

export default Page
