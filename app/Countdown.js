"use client";

import { useEffect, useState } from "react";

// O semestre acaba em 15/12 (fim do dia, 23:59:59, horário local).
const END_MONTH = 11; // dezembro (0 = janeiro)
const END_DAY = 15;

const pad = (n) => String(n).padStart(2, "0");

function getTarget(now) {
  return new Date(now.getFullYear(), END_MONTH, END_DAY, 23, 59, 59);
}

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
  };
}

export default function Countdown() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Evita diferença entre servidor e navegador (hidratação).
  if (!now) return <div className="loading" aria-hidden="true" />;

  const target = getTarget(now);
  const diff = target - now;
  const finished = diff <= 0;
  const t = split(diff);

  const clock = now.toLocaleTimeString("pt-BR", { hour12: false });
  const today = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="wrap" aria-labelledby="titulo">
      <p className="now">
        <time dateTime={now.toISOString()}>{clock}</time>
        <span>{today}</span>
      </p>

      <h1 id="titulo">
        {finished
          ? "O semestre acabou. Bom descanso!"
          : "Falta isto para o fim do semestre, em 15/12"}
      </h1>

      <div className="digits" role="timer" aria-live="off">
        {Object.entries(t).map(([label, value]) => (
          <div className="cell" key={label}>
            <span className="num">{pad(value)}</span>
            <span className="label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
