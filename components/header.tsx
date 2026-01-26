"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === "undefined") return

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined" || pathname !== "/") return

    // Solo observamos secciones que están en la homepage (no incluimos "servicios" porque es una página separada)
    const sections = ["quienes-somos", "clientes", "capacitaciones", "contacto"]

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          setActiveSection(id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    // Detectar cuando estamos en el top (sin sección activa)
    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection("")
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [pathname])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const scrollToTop = (e: React.MouseEvent) => {
    if (pathname === "/") {
      // Si ya estamos en la homepage, solo hacemos scroll al top
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
      setActiveSection("")
    }
    // Si no estamos en "/", dejamos que el href="/" funcione normalmente para navegar
    closeMobileMenu()
  }

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/" && !activeSection
    }
    return pathname === path
  }

  const isSectionActive = (section: string) => {
    return pathname === "/" && activeSection === section
  }

  return (
    <header
      className={`
        bg-white sticky top-0 z-50
        transition-all duration-300
        ${isScrolled ? "shadow-lg" : "shadow-sm"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          {/* Logo */}
          <div className="flex items-center">
            <a
              href="/"
              onClick={scrollToTop}
              className="flex items-center transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              <Image
                src="/images/logo.png"
                alt="Tecnoservis - Mantenimiento Seguridad e Higiene"
                width={550}
                height={165}
                className="h-40 w-auto"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {/* Inicio */}
            <a
              href="/"
              onClick={scrollToTop}
              className={`font-medium text-sm transition-all duration-300 cursor-pointer ${
                isActive("/")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Inicio
            </a>

            {/* Quiénes Somos */}
            <Link
              href="/#quienes-somos"
              className={`font-medium text-sm transition-all duration-300 ${
                isSectionActive("quienes-somos")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Quiénes Somos
            </Link>

            {/* Servicios - va a página separada */}
            <Link
              href="/servicios"
              className={`font-medium text-sm transition-all duration-300 ${
                isActive("/servicios")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Servicios
            </Link>

            {/* Clientes */}
            <Link
              href="/#clientes"
              className={`font-medium text-sm transition-all duration-300 ${
                isSectionActive("clientes")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Clientes
            </Link>

            {/* Capacitación */}
            <Link
              href="/#capacitaciones"
              className={`font-medium text-sm transition-all duration-300 ${
                isSectionActive("capacitaciones")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Capacitación
            </Link>

            {/* Contacto */}
            <Link
              href="/#contacto"
              className={`font-medium text-sm transition-all duration-300 ${
                isSectionActive("contacto")
                  ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                  : "text-slate-600 hover:text-slate-800 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              Contacto
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-800 transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="Menú"
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12M6 12h12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col space-y-3">
              <a
                href="/"
                onClick={scrollToTop}
                className={`font-medium text-sm transition-all duration-300 cursor-pointer ${
                  isActive("/")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Inicio
              </a>
              <Link
                href="/#quienes-somos"
                onClick={closeMobileMenu}
                className={`font-medium text-sm transition-all duration-300 ${
                  isSectionActive("quienes-somos")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Quiénes Somos
              </Link>
              <Link
                href="/servicios"
                onClick={closeMobileMenu}
                className={`font-medium text-sm transition-all duration-300 ${
                  isActive("/servicios")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Servicios
              </Link>
              <Link
                href="/#clientes"
                onClick={closeMobileMenu}
                className={`font-medium text-sm transition-all duration-300 ${
                  isSectionActive("clientes")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Clientes
              </Link>
              <Link
                href="/#capacitaciones"
                onClick={closeMobileMenu}
                className={`font-medium text-sm transition-all duration-300 ${
                  isSectionActive("capacitaciones")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Capacitación
              </Link>
              <Link
                href="/#contacto"
                onClick={closeMobileMenu}
                className={`font-medium text-sm transition-all duration-300 ${
                  isSectionActive("contacto")
                    ? "text-slate-800 border-b-2 border-yellow-500 pb-2"
                    : "text-slate-600 hover:text-slate-800 py-2"
                }`}
              >
                Contacto
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
