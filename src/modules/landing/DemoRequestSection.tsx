import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Check } from "lucide-react";

import { createWebsiteOrganization } from "../../services/leadService";
import type { ConsultingPriority } from "../../types/lead";
import { AURA_LITE_INTEREST } from "./auraLiteLinks";

const modulesList = [
  { id: AURA_LITE_INTEREST, name: "Aura Lite / Asistencia y RRHH" },
  { id: "Personas", name: "Personas / Aura HCM" },
  { id: "Operaciones", name: "Operaciones / Aura Maintenance OS" },
  { id: "Documentos", name: "Documentos / Aura Signature" },
  { id: "Dirección", name: "Aura Intelligence (en desarrollo)" },
  { id: "Discovery", name: "Aura Discovery (en desarrollo)" },
  { id: "Growth", name: "Aura Growth (en desarrollo)" },
  { id: "Consultor", name: "Aura Consultor (en desarrollo)" },
  { id: "Ecosistema completo", name: "Ecosistema completo" },
];

const getPriority = (companySize: string, phone: string): ConsultingPriority => {
  if (companySize === "201-500" || companySize === "500+") return "HIGH";
  if (phone.trim()) return "MEDIUM";
  return "LOW";
};

const getRecommendedNextStep = (
  mainChallenge: string,
  interestAreas: string[],
): string => {
  if (interestAreas.includes(AURA_LITE_INTEREST)) {
    return "Coordinar una demostración de Aura Lite según las necesidades de la empresa.";
  }

  const normalized = `${mainChallenge} ${interestAreas.join(" ")}`.toLowerCase();

  if (normalized.includes("operaciones") || normalized.includes("mantenimiento")) {
    return "Contactar para conocer el alcance de Aura Maintenance OS.";
  }

  if (normalized.includes("documentos") || normalized.includes("firma")) {
    return "Contactar para conocer el alcance de Aura Signature.";
  }

  if (normalized.includes("personas") || normalized.includes("rh")) {
    return "Contactar para conocer el alcance de Aura HCM.";
  }

  if (normalized.includes("dirección") || normalized.includes("decisiones") || normalized.includes("discovery") || normalized.includes("growth") || normalized.includes("consultor")) {
    return "Compartir información sobre la evolución de las soluciones de interés y confirmar su disponibilidad.";
  }

  return "Contactar para conocer las necesidades de la organización.";
};

const DemoRequestSection = () => {
  const { search } = useLocation();
  const [formData, setFormData] = useState({
    contactName: "",
    companyName: "",
    email: "",
    phone: "",
    industry: "",
    companySize: "51-200",
    mainChallenge: "",
    notes: "",
  });

  const interest = new URLSearchParams(search).get("interes");
  const validInterest = interest && modulesList.some((item) => item.id === interest) ? interest : null;
  const [selectedAreas, setSelectedAreas] = useState<string[]>(() => validInterest ? [validInterest] : []);
  const [previousSearch, setPreviousSearch] = useState(search);
  // Add the requested interest when navigation changes, retaining manually selected areas.
  if (search !== previousSearch) {
    setPreviousSearch(search);
    if (validInterest) {
      setSelectedAreas((previous) => previous.includes(validInterest) ? previous : [...previous, validInterest]);
    }
  }

  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area)
        ? prev.filter((item) => item !== area)
        : [...prev, area],
    );
  };

  const validateForm = () => {
    const tempErrors: string[] = [];

    if (!formData.contactName.trim()) {
      tempErrors.push("El nombre completo es requerido.");
    }

    if (!formData.companyName.trim()) {
      tempErrors.push("La empresa es requerida.");
    }

    if (!formData.email.trim()) {
      tempErrors.push("El correo electrónico es requerido.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.push("El correo electrónico no tiene un formato válido.");
    }

    if (!formData.mainChallenge.trim()) {
      tempErrors.push("Cuéntanos brevemente el principal reto de tu organización.");
    }

    if (selectedAreas.length === 0) {
      tempErrors.push("Selecciona al menos un área de interés.");
    }

    setErrors(tempErrors);
    return tempErrors.length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm() || isSubmitting) return;

    setIsSubmitting(true);
    setErrors([]);
    setSuccess(false);

    try {
      await createWebsiteOrganization({
        companyName: formData.companyName.trim(),
        contactName: formData.contactName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        industry: formData.industry.trim(),
        companySize: formData.companySize,
        mainChallenge: formData.mainChallenge.trim(),
        interestAreas: selectedAreas,
        notes: formData.notes.trim(),
        source: "auranexus.io",
        stage: "DISCOVERY",
        priority: getPriority(formData.companySize, formData.phone),
        recommendedNextStep: getRecommendedNextStep(
          formData.mainChallenge,
          selectedAreas,
        ),
      });

      setFormData({
        contactName: "",
        companyName: "",
        email: "",
        phone: "",
        industry: "",
        companySize: "51-200",
        mainChallenge: "",
        notes: "",
      });

      setSelectedAreas([]);
      setSuccess(true);
    } catch (error) {
      console.error("AURA WEBSITE ERROR", error);

      const message =
        error instanceof Error
          ? error.message
          : "No pudimos registrar tu solicitud en este momento. Inténtalo nuevamente.";

      setErrors([message]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden border-t border-slate-900 bg-slate-950 px-4 py-24 md:px-8"
    >
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-500/5 blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Conoce las soluciones Aura
          </span>

          <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-100 md:text-5xl mt-4">
            {selectedAreas.includes(AURA_LITE_INTEREST) ? "Solicita una demostración de Aura Lite" : "Hablemos de tu empresa"}
          </h3>

          <p className="text-base font-light leading-relaxed text-slate-400 mt-6">
            Cuéntanos qué necesita tu organización y qué soluciones de Aura Nexus te interesan. Te compartiremos información sobre su desarrollo, disponibilidad y posibilidades de presentación según las capacidades verificadas.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/15 p-6 shadow-2xl backdrop-blur-md md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="contactName"
                  aria-label="Nombre completo"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  placeholder="Nombre completo"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                />

                <input
                  type="text"
                  name="companyName"
                  aria-label="Empresa"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Empresa"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  name="email"
                  aria-label="Correo electrónico"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Correo electrónico"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                />

                <input
                  type="tel"
                  name="phone"
                  aria-label="WhatsApp o teléfono"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="WhatsApp / teléfono"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="industry"
                  aria-label="Sector o industria"
                  value={formData.industry}
                  onChange={handleInputChange}
                  placeholder="Sector / industria"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                />

                <select
                  name="companySize"
                  aria-label="Tamaño de la empresa"
                  value={formData.companySize}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
                >
                  <option value="1-10">1 - 10 colaboradores</option>
                  <option value="11-50">11 - 50 colaboradores</option>
                  <option value="51-200">51 - 200 colaboradores</option>
                  <option value="201-500">201 - 500 colaboradores</option>
                  <option value="500+">Más de 500 colaboradores</option>
                </select>
              </div>

              <p id="intereses-label" className="text-sm font-semibold text-slate-200">Soluciones de interés (selecciona al menos una)</p>
              <div role="group" aria-labelledby="intereses-label" className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {modulesList.map((item) => {
                  const isSelected = selectedAreas.includes(item.id);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleArea(item.id)}
                      aria-pressed={isSelected}
                      className={[
                        "flex items-center gap-2 rounded-xl border p-2.5 text-left transition-all",
                        isSelected
                          ? "border-cyan-500/40 bg-cyan-500/5 text-white"
                          : "border-slate-800/80 bg-slate-950/40 text-slate-400 hover:border-slate-700",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                          isSelected
                            ? "border-cyan-500 bg-cyan-500 text-slate-950"
                            : "border-slate-700 bg-slate-950",
                        ].join(" ")}
                      >
                        {isSelected && <Check size={10} strokeWidth={4} />}
                      </div>

                      <span className="text-[10px] font-semibold md:text-xs">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <textarea
                name="mainChallenge"
                aria-label="Principal reto de la organización"
                value={formData.mainChallenge}
                onChange={handleInputChange}
                rows={3}
                placeholder="Principal reto"
                className="w-full resize-none rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
              />

              <textarea
                name="notes"
                aria-label="Objetivo a 12 meses"
                value={formData.notes}
                onChange={handleInputChange}
                rows={2}
                placeholder="Objetivo a 12 meses"
                className="w-full resize-none rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-sm text-slate-200 outline-none"
              />

              <AnimatePresence>
                {errors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                    className="overflow-hidden rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400"
                  >
                    <div className="mb-1 flex items-center gap-1.5 font-bold">
                      <AlertCircle size={14} />
                      <span>Por favor revisa lo siguiente:</span>
                    </div>

                    <ul className="list-disc space-y-0.5 pl-4 font-light">
                      {errors.map((error) => (
                        <li key={error}>{error}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    role="status"
                    className="overflow-hidden rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-400"
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <Check size={14} />
                      <span>Solicitud recibida.</span>
                    </div>
                    <p className="mt-1 pl-5 font-light">
                      Nuestro equipo revisará tu solicitud y podrá ponerse en contacto contigo.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Enviando..." : selectedAreas.includes(AURA_LITE_INTEREST) ? "Solicitar demostración" : "Solicitar información"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoRequestSection;