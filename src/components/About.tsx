"use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/Button";

export const About: React.FC = () => {
  const router = useRouter();

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-200 relative">
              <Image
                src="https://picsum.photos/800/800"
                alt="Desarrollador trabajando"
                width={800}
                height={800}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-bold text-2xl">
                    Más de 5 años de experiencia
                  </p>
                  <p className="text-slate-200">En desarrollo Full Stack</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full -z-10 blur-3xl"></div>
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">
              Tu socio tecnológico de confianza
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Entiendo que tu negocio no puede detenerse. Mi enfoque se centra
              en realizar integraciones y mantenimientos con **cero tiempo de
              inactividad** (Zero Downtime) y máxima seguridad.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Utilizo las tecnologías más modernas como Next.js, React, Node.js
              y TypeScript para asegurar que tu aplicación no solo funcione hoy,
              sino que escale mañana.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                "Comunicación clara",
                "Entrega a tiempo",
                "Código documentado",
                "Soporte post-entrega",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button size="lg" onClick={() => router.push("#contact")}>
              Hablemos de tu proyecto
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
