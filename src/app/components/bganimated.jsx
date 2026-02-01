"use client"


export default function AnimatedBackground() {
return (
<div className="absolute inset-0 -z-10 overflow-hidden">
<div className="absolute w-96 h-96 bg-orange-300/40 rounded-full blur-3xl top-10 left-10 animate-pulse" />
<div className="absolute w-96 h-96 bg-amber-200/40 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />
<div className="absolute w-72 h-72 bg-orange-200/30 rounded-full blur-3xl top-1/2 left-1/3 animate-pulse" />
</div>
)
}