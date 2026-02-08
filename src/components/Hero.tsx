"use client";

import { ArrowRight, Terminal } from "lucide-react";
import React, { useEffect, useRef } from "react";

import { Button } from "@/src/components/ui/Button";
import gsap from "gsap";
import { useRouter } from "next/navigation";

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          textRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .from(
          buttonRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .from(
          visualRef.current,
          {
            x: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.8",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 overflow-hidden"
    >
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-4">
            Disponible para nuevos proyectos
          </div>
          <h1
            ref={titleRef}
            className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl mb-6"
          >
            Llevo tus aplicaciones <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
              al siguiente nivel
            </span>
          </h1>
          <p
            ref={textRef}
            className="text-xl text-muted-foreground mb-8 max-w-150"
          >
            Especialista en integraciones API, pasarelas de pago y optimización
            de software existente. Transformo código complejo en soluciones
            escalables.
          </p>
          <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="gap-2"
              onClick={() => router.push("#contact")}
            >
              Iniciar Integración <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push("#services")}
            >
              Ver Servicios
            </Button>
          </div>
        </div>

        <div ref={visualRef} className="relative hidden md:block">
          <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-30"></div>
          <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
              <span className="text-xs text-slate-400 ml-2 font-mono">
                integracion_pagos.ts
              </span>
            </div>
            <div className="font-mono text-sm text-slate-300 space-y-2">
              <p>
                <span className="text-purple-400">async function</span>{" "}
                <span className="text-blue-400">procesarPago</span>(orden) {"{"}
              </p>
              <p className="pl-4">
                <span className="text-slate-500">
                  {/* Validar inventario API externa */}
                </span>
              </p>
              <p className="pl-4">
                <span className="text-purple-400">const</span> stock ={" "}
                <span className="text-purple-400">await</span> inventoryApi.
                <span className="text-blue-400">check</span>(orden.id);
              </p>
              <p className="pl-4">
                <span className="text-purple-400">if</span> (!stock){" "}
                <span className="text-purple-400">throw new</span>{" "}
                <span className="text-yellow-400">Error</span>(&apos;Sin
                stock&apos;);
              </p>
              <br />
              <p className="pl-4">
                <span className="text-slate-500">
                  {/* Procesar con Stripe/MercadoPago */}
                </span>
              </p>
              <p className="pl-4">
                <span className="text-purple-400">const</span> resultado ={" "}
                <span className="text-purple-400">await</span> paymentGateway.
                <span className="text-blue-400">charge</span>(orden);
              </p>
              <p className="pl-4">
                <span className="text-purple-400">return</span> resultado.status
                === <span className="text-green-400">&apos;success&apos;</span>;
              </p>
              <p>{"}"}</p>
              <div className="flex items-center gap-2 mt-4 text-green-400">
                <Terminal className="h-4 w-4" />
                <span>Integración completada exitosamente.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
