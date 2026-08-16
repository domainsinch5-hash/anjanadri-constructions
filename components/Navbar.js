 "use client";
import Image from "next/image";
import {useState} from "react";
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="navWrap">
  <a className="brand" href="/"><Image src="/images/logo.png" alt="Anjanadri Constructions" width={170} height={70}/></a>
  <button className="hamb" onClick={()=>setOpen(!open)}>☰</button>
  <nav className={open?"nav open":"nav"}>
   <a href="/" onClick={()=>setOpen(false)}>Home</a>
   <a href="/about" onClick={()=>setOpen(false)}>About Us</a>
   <a href="/services" onClick={()=>setOpen(false)}>Services</a>
   <a href="/projects" onClick={()=>setOpen(false)}>Projects</a>
   <a href="/contact" onClick={()=>setOpen(false)}>Contact</a>
   <a className="navCta" href="/quote" onClick={()=>setOpen(false)}>GET A QUOTE</a>
  </nav>
 </div></header>
}