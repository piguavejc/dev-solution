"use client";

import {
  ArrowUpRight,
  Code,
  CreditCard,
  Database,
  Globe,
  Server,
  Wrench,
} from "lucide-react";
import React, { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Database,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "Integración API REST/GraphQL",
    description:
      "Conexión robusta entre frontends y servicios externos. Sincronización de datos, manejo de errores y caché inteligente.",
  },
  {
    icon: CreditCard,
    color: "text-purple-600",
    bg: "bg-purple-50",
    title: "Pasarelas de Pago",
    description:
      "Stripe, MercadoPago o PayPal. Implementación segura de cobros, suscripciones y manejo de webhooks.",
  },
  {
    icon: Wrench,
    color: "text-orange-600",
    bg: "bg-orange-50",
    title: "Refactorización & Mantenimiento",
    description:
      "Modernización de código legacy. Mejora del rendimiento, limpieza de deuda técnica y actualización de dependencias.",
  },
  {
    icon: Server,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Backend & Serverless",
    description:
      "Desarrollo de endpoints optimizados, Edge Functions o microservicios para extender la lógica de tu negocio.",
  },
  {
    icon: Globe,
    color: "text-pink-600",
    bg: "bg-pink-50",
    title: "SEO Técnico & Performance",
    description:
      "Auditoría Web Vitals. Optimización de carga, SSR (Server Side Rendering) y estructura de metadatos.",
  },
  {
    icon: Code,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    title: "Desarrollo de Módulos",
    description:
      "Construcción de nuevas features aisladas: Dashboards, sistemas de chat, reportes o paneles de administración.",
  },
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 bg-linear-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#a3a3a3_1px,transparent_1px),linear-gradient(to_bottom,#a3a3a3_1px,transparent_1px)] bg-[size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-20 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-blue-100 text-blue-700 mb-4 shadow-sm">
            Mis Especialidades
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 tracking-tight leading-tight">
            Soluciones técnicas <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-primary to-emerald-500">
              a la medida de tu negocio
            </span>
          </h2>
          <p className="text-slate-700 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Me especializo en resolver la complejidad técnica para que tú puedas
            enfocarte en el crecimiento. Código limpio, escalable y listo para
            producción.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative bg-white/90 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-blue-100 hover:border-blue-400 hover:-translate-y-3 focus-within:ring-2 focus-within:ring-blue-400 backdrop-blur-md"
              tabIndex={0}
            >
              <div
                className={`w-16 h-16 rounded-2xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <service.icon className={`h-8 w-8 ${service.color}`} />
              </div>

              <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-blue-700 transition-colors flex items-center justify-between">
                {service.title}
                <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 text-blue-500" />
              </h3>

              <p className="text-slate-800 leading-relaxed font-medium">
                {service.description}
              </p>

              <span className="absolute top-4 right-4 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Ver más
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
