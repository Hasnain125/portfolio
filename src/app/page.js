"use client"


import { useState } from "react"




import AnimatedBackground from "./components/bganimated"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import TechStack from "./components/servers"



export default function Page() {
const [dark, setDark] = useState(true)


return (
<div className={dark ? "dark" : ""}>
<div className="relative min-h-screen bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200 dark:from-gray-900 dark:via-black dark:to-gray-800 transition-all">
<AnimatedBackground />
<Navbar dark={dark} setDark={setDark} />
<Hero/>
<TechStack/>
<Projects />
<Contact />
<Footer />
</div>
</div>
)
}