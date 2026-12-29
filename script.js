const steps = [
  {
    label: "Etapa 1 de 4 · Sin costo",
    title: "Levantamiento y diagnóstico",
    description: "Visita técnica presencial para medir, documentar condiciones eléctricas o mecánicas y detectar riesgos antes de cotizar.",
    items: ["Validación de accesos y seguridad", "Registro fotográfico y medidas", "Identificación de hallazgos críticos"]
  },
  {
    label: "Etapa 2 de 4",
    title: "Cotización y planeación",
    description: "Definimos alcances por partidas, recursos, tiempos y condiciones técnicas antes de iniciar.",
    items: ["Catálogo detallado de conceptos", "Cronograma de ejecución", "Plan de seguridad y materiales"]
  },
  {
    label: "Etapa 3 de 4",
    title: "Ejecución supervisada",
    description: "Las cuadrillas trabajan con seguimiento técnico, control de calidad y comunicación clara con el responsable del sitio.",
    items: ["Supervisión técnica en campo", "Control de avances y seguridad", "Registro fotográfico continuo"]
  },
  {
    label: "Etapa 4 de 4",
    title: "Entrega y liberación",
    description: "Pruebas finales, limpieza del área y documentación de cierre para garantizar una entrega trazable.",
    items: ["Pruebas de operación", "Entrega de evidencias", "Área limpia y hallazgos resueltos"]
  }
];

document.querySelectorAll(".process-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".process-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const step = steps[Number(tab.dataset.step)];
    document.querySelector("#process-label").textContent = step.label;
    document.querySelector("#process-title").textContent = step.title;
    document.querySelector("#process-description").textContent = step.description;
    document.querySelector("#process-checklist").innerHTML = step.items.map((item) => `<li>${item}</li>`).join("");
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
