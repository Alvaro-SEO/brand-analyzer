"use client";

import { useState } from "react";
import type { BrandAnalysis, FormData } from "@/lib/analyzer";

const INDUSTRIES = [
  "Tecnología",
  "Retail / Consumo",
  "Banca / Finanzas",
  "Salud / Pharma",
  "Automoción",
  "Alimentación / Bebidas",
  "Moda / Lujo",
  "Telecomunicaciones",
  "Energía",
  "Educación",
  "Servicios profesionales",
  "Inmobiliario",
  "Entretenimiento / Media",
  "Otro",
];

const COMPANY_SIZES = [
  "Startup (1-10)",
  "Pequeña (11-50)",
  "Mediana (51-250)",
  "Grande (251-1000)",
  "Corporación (1000+)",
];

const CHANNELS = [
  "Instagram",
  "LinkedIn",
  "X / Twitter",
  "TikTok",
  "YouTube",
  "Facebook",
  "Blog / SEO",
  "Email marketing",
  "Prensa / PR",
  "Podcast",
  "Eventos",
  "TV / Radio",
];

const ROLES = [
  "CMO / Director de Marketing",
  "Brand Manager",
  "Director de Comunicación",
  "CEO / Fundador",
  "Head of Digital",
  "Consultor / Agencia",
  "Otro",
];

interface Props {
  onAnalysis: (result: BrandAnalysis, brand: string) => void;
}

export function AnalysisForm({ onAnalysis }: Props) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    role: "",
    brand: "",
    website: "",
    industry: "",
    companySize: "",
    targetAudience: "",
    competitors: "",
    brandValues: "",
    channels: [],
    challenge: "",
  });

  const update = (field: keyof FormData, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleChannel = (channel: string) => {
    setForm((prev) => ({
      ...prev,
      channels: prev.channels.includes(channel)
        ? prev.channels.filter((c) => c !== channel)
        : [...prev.channels, channel],
    }));
  };

  const validateStep = (s: number): boolean => {
    setError("");
    if (s === 1) {
      if (!form.name || !form.email || !form.role) {
        setError("Completa todos los campos de este paso.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError("Introduce un email válido.");
        return false;
      }
    }
    if (s === 2) {
      if (!form.brand || !form.industry || !form.companySize) {
        setError("Completa todos los campos de este paso.");
        return false;
      }
    }
    if (s === 3) {
      if (!form.targetAudience) {
        setError("Describe tu audiencia objetivo.");
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep(step + 1);
  };

  const prevStep = () => {
    setError("");
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(step)) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Error en el análisis");

      const result: BrandAnalysis = await res.json();
      onAnalysis(result, form.brand);
    } catch {
      setError("Error al analizar la marca. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "w-full bg-transparent border-b border-white/20 px-0 py-4 text-white placeholder-white/30 transition focus:border-white focus:outline-none text-lg";

  const selectClasses = `${inputClasses} cursor-pointer appearance-none`;

  const totalSteps = 4;

  return (
    <section id="analyze" className="bg-black px-8 py-32 md:px-16">
      <div className="mx-auto max-w-2xl">
        {/* Progress */}
        <div className="mb-16 flex items-center gap-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`h-[2px] w-12 transition-colors ${
                  i + 1 <= step ? "bg-white" : "bg-white/10"
                }`}
              />
            </div>
          ))}
          <span className="ml-3 text-xs text-white/30">
            {step}/{totalSteps}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: About you */}
          {step === 1 && (
            <div className="animate-fade-up">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
                Paso 01 — Sobre ti
              </p>
              <h2 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
                CUÉNTANOS
                <br />
                <span className="text-white/20">QUIÉN ERES</span>
              </h2>

              <div className="space-y-2">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Tu nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="María García"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Email corporativo
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="maria@tuempresa.com"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Tu rol
                  </label>
                  <select
                    id="role"
                    value={form.role}
                    onChange={(e) => update("role", e.target.value)}
                    className={selectClasses}
                  >
                    <option value="" className="bg-black">Selecciona tu rol</option>
                    {ROLES.map((r) => (
                      <option key={r} value={r} className="bg-black">{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Brand */}
          {step === 2 && (
            <div className="animate-fade-up">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
                Paso 02 — Tu marca
              </p>
              <h2 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
                HÁBLANOS DE
                <br />
                <span className="text-white/20">TU MARCA</span>
              </h2>

              <div className="space-y-2">
                <div>
                  <label htmlFor="brand" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Nombre de la marca
                  </label>
                  <input
                    id="brand"
                    type="text"
                    value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    placeholder="Zara, BBVA, Telefónica..."
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="website" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Web (opcional)
                  </label>
                  <input
                    id="website"
                    type="text"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                    placeholder="https://tumarca.com"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="industry" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Industria
                  </label>
                  <select
                    id="industry"
                    value={form.industry}
                    onChange={(e) => update("industry", e.target.value)}
                    className={selectClasses}
                  >
                    <option value="" className="bg-black">Selecciona industria</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind} className="bg-black">{ind}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="companySize" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Tamaño de empresa
                  </label>
                  <select
                    id="companySize"
                    value={form.companySize}
                    onChange={(e) => update("companySize", e.target.value)}
                    className={selectClasses}
                  >
                    <option value="" className="bg-black">Selecciona tamaño</option>
                    {COMPANY_SIZES.map((s) => (
                      <option key={s} value={s} className="bg-black">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="brandValues" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Valores de marca / posicionamiento (opcional)
                  </label>
                  <input
                    id="brandValues"
                    type="text"
                    value={form.brandValues}
                    onChange={(e) => update("brandValues", e.target.value)}
                    placeholder="Innovación, cercanía, sostenibilidad..."
                    className={inputClasses}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Audience & Competition */}
          {step === 3 && (
            <div className="animate-fade-up">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
                Paso 03 — Audiencia y competencia
              </p>
              <h2 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
                ¿A QUIÉN
                <br />
                <span className="text-white/20">TE DIRIGES?</span>
              </h2>

              <div className="space-y-2">
                <div>
                  <label htmlFor="targetAudience" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Describe tu audiencia objetivo
                  </label>
                  <textarea
                    id="targetAudience"
                    value={form.targetAudience}
                    onChange={(e) => update("targetAudience", e.target.value)}
                    placeholder="Ej: Mujeres 25-45, urbanas, interesadas en moda sostenible, poder adquisitivo medio-alto..."
                    rows={3}
                    className={`${inputClasses} resize-none border border-white/20 p-4`}
                  />
                </div>

                <div>
                  <label htmlFor="competitors" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Principales competidores (2-4)
                  </label>
                  <input
                    id="competitors"
                    type="text"
                    value={form.competitors}
                    onChange={(e) => update("competitors", e.target.value)}
                    placeholder="Nike, Adidas, New Balance..."
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="challenge" className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-1">
                    Principal reto de marca actual (opcional)
                  </label>
                  <textarea
                    id="challenge"
                    value={form.challenge}
                    onChange={(e) => update("challenge", e.target.value)}
                    placeholder="Ej: Nos perciben como una marca cara, necesitamos rejuvenecer nuestro público..."
                    rows={2}
                    className={`${inputClasses} resize-none border border-white/20 p-4`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Channels */}
          {step === 4 && (
            <div className="animate-fade-up">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
                Paso 04 — Canales
              </p>
              <h2 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
                ¿DÓNDE
                <br />
                <span className="text-white/20">COMUNICAS?</span>
              </h2>

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
                  Selecciona tus canales activos
                </label>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {CHANNELS.map((channel) => {
                    const selected = form.channels.includes(channel);
                    return (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => toggleChannel(channel)}
                        className={`border px-4 py-3 text-sm transition-all ${
                          selected
                            ? "border-white bg-white text-black"
                            : "border-white/20 text-white/50 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {channel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="mt-6 text-sm font-medium text-red-400">{error}</p>
          )}

          {/* Navigation */}
          <div className="mt-12 flex items-center gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="border border-white/20 px-8 py-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/50 transition-all hover:border-white hover:text-white"
              >
                Atrás
              </button>
            )}

            {step < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                className="group flex-1 border border-white py-5 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black"
              >
                Continuar
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="group flex-1 border border-white py-5 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Analizando con IA...
                  </span>
                ) : (
                  "Obtener diagnóstico"
                )}
              </button>
            )}
          </div>

          <p className="mt-6 text-center text-xs text-white/20">
            {step === totalSteps
              ? "Al enviar aceptas recibir el informe por email."
              : `Paso ${step} de ${totalSteps} — Todos los datos mejoran la calidad del análisis`}
          </p>
        </form>
      </div>
    </section>
  );
}
