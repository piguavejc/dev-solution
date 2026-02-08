"use client";

import {
  ArrowRight,
  Clock,
  MessageCircle,
  Smartphone,
  Zap,
} from "lucide-react";
import React, { useEffect, useRef } from "react";

import { Button } from "@/src/components/ui/Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneNumber = "593983526509"; // Reemplaza con tu número
  const defaultMessage =
    "Hola, estoy interesado en tus servicios de desarrollo.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-animate", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-125 h-125 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-125 h-125 bg-green-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="contact-animate inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Disponible para nuevos proyectos
          </div>

          <h2 className="contact-animate text-5xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">
            ¿Listo para conectar <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-500">
              tus sistemas?
            </span>
          </h2>

          <p className="contact-animate text-slate-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Evita correos lentos y reuniones innecesarias. Escríbeme
            directamente por WhatsApp para analizar tu caso técnico y comenzar
            cuanto antes.
          </p>

          <div className="contact-animate flex justify-center mb-16">
            <div className="group relative">
              <div className="absolute -inset-1 bg-linear-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <Button
                onClick={() => window.open(whatsappUrl, "_blank")}
                className="relative w-full sm:w-auto h-16 px-10 bg-slate-900 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-4 hover:bg-slate-800 transition-all border border-slate-800 hover:border-green-500/50"
              >
                <MessageCircle className="w-7 h-7 text-green-500 fill-current" />
                <span>Iniciar Chat en WhatsApp</span>
                <ArrowRight className="w-5 h-5 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          <div className="contact-animate grid grid-cols-1 sm:grid-cols-3 gap-6 text-slate-400 border-t border-slate-900/50 pt-12">
            <div className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-slate-900/50 transition-colors">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-yellow-500">
                <Zap className="w-6 h-6" />
              </div>
              <div className="font-semibold text-white">Respuesta Rápida</div>
              <p className="text-sm">Generalmente en &lt; 1 hora</p>
            </div>
            <div className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-slate-900/50 transition-colors">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-blue-500">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="font-semibold text-white">Trato Directo</div>
              <p className="text-sm">Hablas con el desarrollador</p>
            </div>
            <div className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-slate-900/50 transition-colors">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-purple-500">
                <Clock className="w-6 h-6" />
              </div>
              <div className="font-semibold text-white">Horario Flexible</div>
              <p className="text-sm">Atención a urgencias</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
