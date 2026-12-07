import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";

import { navLinks } from "@/data/site";
import { services } from "@/data/services";
import Button from "@/components/ui/Button";
import logo from "@/assets/ocp-logo.png";

// Hide Industries without deleting it from the project
const visibleNavLinks = navLinks.filter((link) => link.path !== "/industries");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const location = useLocation();

  // Close menus when navigating
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-brand-navy/80 shadow-lg backdrop-blur-xl"
          : "border-b border-white/5 bg-brand-navy"
      }`}
    >
      <div
        className={`container-mw container-px flex items-center justify-between transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center"
          aria-label="On Call Prime home"
        >
          <img
            src={logo}
            alt="On Call Prime"
            className={`w-auto object-contain transition-all duration-500 ${
              scrolled ? "h-11" : "h-14"
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {visibleNavLinks.slice(1).map((link) => {
            if (link.path === "/services") {
              return (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(event.relatedTarget as Node)
                    ) {
                      setServicesOpen(false);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setServicesOpen(false);
                    }
                  }}
                >
                  {/* Services dropdown trigger */}
                  <div className="group relative flex items-center gap-1.5 py-2 text-sm font-semibold text-white/75 transition-colors duration-300 hover:text-white">
                    <Link to="/services" onClick={() => setServicesOpen(false)}>
                      Services
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle services dropdown"
                      aria-expanded={servicesOpen}
                      aria-controls="desktop-services-dropdown"
                      onClick={() => setServicesOpen((current) => !current)}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <span
                      className={`absolute bottom-0 left-0 h-px bg-brand-green transition-all duration-300 ${servicesOpen ? "w-full" : "w-0 group-hover:w-full"}`}
                    />
                  </div>

                  {/* Desktop services dropdown */}
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        id="desktop-services-dropdown"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-4"
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-brand-navy p-2 shadow-2xl">
                          {/* Individual services */}
                          {services.map((service) => {
                            const Icon = service.icon;

                            return (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-300 hover:bg-white/[0.07]"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blueLight transition-all duration-300 group-hover:bg-brand-blue group-hover:text-white">
                                  <Icon className="h-4 w-4" />
                                </div>

                                <span className="flex-1 text-[13px] font-medium text-white/75 transition-colors duration-300 group-hover:text-white">
                                  {service.title}
                                </span>

                                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-brand-green" />
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                className="group relative py-2 text-sm font-semibold text-white/75 transition-colors duration-300 hover:text-white"
              >
                {link.label}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-brand-green transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button to="/contact" size="sm">
            Let's Talk
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-brand-blue/30 hover:bg-brand-blue/10 hover:text-brand-blueLight lg:hidden"
          onClick={() => {
            setOpen((current) => !current);
            setMobileServicesOpen(false);
          }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-white/10 bg-brand-navy/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-mw container-px max-h-[calc(100dvh-5rem)] overflow-y-auto py-6">
              <div className="flex flex-col">
                {visibleNavLinks.map((link, i) => {
                  if (link.path === "/services") {
                    return (
                      <div key={link.path} className="border-b border-white/10">
                        {/* Mobile services trigger */}
                        <div className="flex w-full items-center justify-between py-4 text-base font-semibold text-white/80">
                          <Link
                            to="/services"
                            onClick={() => {
                              setOpen(false);
                              setMobileServicesOpen(false);
                            }}
                            className="flex-1 transition-colors hover:text-white"
                          >
                            Services
                          </Link>
                          <button
                            type="button"
                            aria-label="Toggle services dropdown"
                            aria-expanded={mobileServicesOpen}
                            aria-controls="mobile-services-dropdown"
                            onClick={() =>
                              setMobileServicesOpen((current) => !current)
                            }
                            className="flex h-9 w-9 items-center justify-center"
                          >
                            <ChevronDown
                              className={`h-4 w-4 text-brand-blueLight transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                        </div>

                        {/* Mobile services dropdown */}
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              id="mobile-services-dropdown"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{
                                height: "auto",
                                opacity: 1,
                              }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="mb-4 flex flex-col gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-2">
                                {services.map((service) => {
                                  const Icon = service.icon;

                                  return (
                                    <Link
                                      key={service.slug}
                                      to={`/services/${service.slug}`}
                                      onClick={() => {
                                        setOpen(false);
                                        setMobileServicesOpen(false);
                                      }}
                                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                                    >
                                      <Icon className="h-4 w-4 shrink-0 text-brand-blueLight" />

                                      <span className="flex-1">
                                        {service.title}
                                      </span>

                                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/30" />
                                    </Link>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: i * 0.04,
                        duration: 0.25,
                      }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between border-b border-white/10 py-4 text-base font-semibold text-white/80 transition-colors hover:text-white"
                      >
                        {link.label}

                        <span className="h-1.5 w-1.5 rounded-full bg-brand-green opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: visibleNavLinks.length * 0.04,
                  duration: 0.25,
                }}
                className="mt-6"
              >
                <Button
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="w-full justify-center"
                >
                  Schedule a Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </motion.div>

              {/* Mobile footer */}
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-6 bg-white/10" />

                <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/25">
                  On Call Prime
                </span>

                <span className="h-px w-6 bg-white/10" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
