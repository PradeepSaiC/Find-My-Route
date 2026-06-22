import { useEffect, useState } from "react"


const Navbar = () => {
  const [darkMode,setDarkMode] = useState(()=>{
    return localStorage.getItem("theme") === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  useEffect(()=> {
    if(darkMode){
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme","dark");
    }else{
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme","light")
    }
  },[darkMode])
  return (

<div>
<nav class=" bg-neutral-secondary-soft bg-white fixed w-full z-20 top-0 start-0 border-b border-default dark:border-white dark:bg-black">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <a href="#" class="flex items-center space-x-3 rtl:space-x-reverse">
        <h2 class="dark:text-white self-center text-xl text-heading font-semibold whitespace-nowrap">Find My Route</h2>
    </a>
  <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200 rounded-lg transition-colors"
    >
      {darkMode ? "☀️" : "🌙"}
    </button>

  </div>
</nav>
</div>



  )
}

export default Navbar