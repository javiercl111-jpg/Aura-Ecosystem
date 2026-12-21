import { ArrowRight, CalendarClock, Clock, FileText, MapPin, ShieldCheck, Smartphone, Users, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AURA_LITE_CONTACT } from './auraLiteLinks';

const features = [
  { icon: Clock, title: 'Control de asistencia', description: 'Consulta entradas, salidas y marcajes que requieren revisión.' },
  { icon: CalendarClock, title: 'Horarios y turnos', description: 'Configura varios horarios y revisa la puntualidad según el horario asignado.' },
  { icon: MapPin, title: 'Ubicación del marcaje', description: 'Consulta desde dónde se realizó un marcaje cuando el registro de ubicación está habilitado.' },
  { icon: WifiOff, title: 'Marcaje sin internet', description: 'En el flujo habilitado, conserva la fecha y hora originales del marcaje y envíalo al recuperar la conexión.' },
  { icon: Users, title: 'Gestión de empleados', description: 'Consulta el Kardex, los datos personales y del puesto; agiliza el alta de personal mediante una plantilla.' },
  { icon: FileText, title: 'Reporte de asistencia', description: 'Consulta puntualidad, retardos, incidencias y tiempo extra registrado en PDF y Excel.' },
  { icon: ShieldCheck, title: 'Permisos por perfil', description: 'Organiza el acceso a las funciones según las responsabilidades de cada usuario.' },
  { icon: Smartphone, title: 'Computadora y celular', description: 'Registra o consulta la asistencia desde distintos dispositivos, de acuerdo con tu perfil.' },
];


const AuraLiteSection = () => (
  <section id="aura-lite" aria-labelledby="aura-lite-title" className="relative isolate overflow-hidden border-y border-cyan-400/15 bg-[#071325] px-4 py-16 md:px-8 md:py-24">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_5%,rgba(45,212,191,.11),transparent_55%),radial-gradient(ellipse_at_90%_95%,rgba(251,113,133,.06),transparent_48%)]" />
    <div className="relative mx-auto max-w-7xl">
      <div className="grid items-center gap-9 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
        <div>
          <h2 id="aura-lite-title" className="text-sm font-semibold tracking-[.18em] text-teal-300 uppercase">Aura Lite · Recursos Humanos</h2>
          <p className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">Gestiona la asistencia de tu equipo con mayor claridad.</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">Centraliza el control de asistencia y la gestión de empleados. Consulta la información que necesitas para organizar horarios, revisar incidencias y dar seguimiento a tu operación diaria.</p>
          <Link to={AURA_LITE_CONTACT} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-300 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 sm:w-auto">
            Solicitar demostración de Aura Lite <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-teal-300/25 bg-[#071020] p-4 shadow-xl shadow-black/25 sm:p-7">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-teal-300 via-cyan-400 to-rose-400" />
          <img src="/aura-lite-logo.webp" alt="Logo institucional de Aura Lite" width={1000} height={500} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl object-contain" />
        </div>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4 md:mt-16 md:gap-4">
        {features.map(({icon: Icon, title, description}) => (
          <article key={title} className="rounded-2xl border border-slate-700/60 bg-slate-950/45 p-5 md:p-6">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-300">
              <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-400/15 bg-teal-400/5 p-5 sm:flex-row sm:items-center md:p-6">
        <p className="max-w-2xl text-sm leading-6 text-slate-300">Conoce Aura Lite con una demostración adaptada a las necesidades de tu empresa.</p>
        <Link to={AURA_LITE_CONTACT} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-teal-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300">
          Solicitar demostración <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default AuraLiteSection;
