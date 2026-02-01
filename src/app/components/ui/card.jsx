"use client"

import * as React from "react"

function Card({ className, children, ...props }) {
  return (
    <div
      className={`rounded-3xl bg-white/60 dark:bg-black/40 backdrop-blur-xl shadow-xl p-6 transition-transform hover:scale-105 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

function CardContent({ className, children, ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`} {...props}>
      {children}
    </div>
  )
}

export { Card, CardContent }
