"use client";

import React, { useState } from 'react';

export default function HolcimDashboard() {
  const [activeTab, setActiveTab] = useState('resumen');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-6">
      {/* HEADER */}
      <header className="mb-8 border-b border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            PROYECTO INTEGRADOR • FINANZAS CORPORATIVAS
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-2">
            Holcim Ecuador S.A. — Análisis Financiero y de Inversión
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Evaluación de viabilidad: Ampliación de Planta & Lógica Multiagente con IA
          </p>
        </div>
        <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-right text-xs text-slate-300">
          <p><span className="font-semibold text-emerald-400">Estado:</span> Evaluado / Recomendado</p>
          <p><span className="font-semibold text-emerald-400">Despliegue:</span> Vercel Production</p>
        </div>
      </header>

      {/* NAV TABS */}
      <nav className="flex space-x-2 border-b border-slate-800 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'resumen', label: '📊 Resumen & Desafío' },
          { id: 'evaluacion', label: '💰 Evaluación Financiera (VAN/TIR)' },
          { id: 'ratios', label: '📈 Razones Financieras' },
          { id: 'escenarios', label: '🎯 Escenarios & Riesgos' },
          { id: 'agentes', label: '🤖 Arquitectura Multiagente' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-800 text-emerald-400 border-b-2 border-emerald-400'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* CONTENIDO DE LAS PESTAÑAS */}
      <main>
        {/* TAB 1: RESUMEN Y DESAFÍO */}
        {activeTab === 'resumen' && (
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-3">❓ Desafío Financiero</h2>
              <p className="text-slate-300 text-base leading-relaxed">
                <strong className="text-emerald-400">Pregunta Concreta:</strong> ¿Es económica y financieramente viable para 
                <strong> Holcim Ecuador S.A.</strong> realizar una inversión de capital (CapEx) de <strong>$12,500,000 USD</strong> 
                para la implementación de una nueva línea de producción de cemento ecológico (EcoPact) financiada al 60% mediante 
                deuda bancaria y 40% con recursos propios?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-400 uppercase tracking-wider">Inversión Inicial (CapEx)</p>
                <p className="text-2xl font-bold text-white mt-1">$12,500,000</p>
                <span className="text-xs text-slate-500">USD (Año 0)</span>
              </div>
              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-400 uppercase tracking-wider">VAN (Tasa 9.45%)</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">$3,842,150</p>
                <span className="text-xs text-emerald-500/80">✅ Viable (VAN &gt; 0)</span>
              </div>
              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-400 uppercase tracking-wider">TIR del Proyecto</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">16.85%</p>
                <span className="text-xs text-emerald-500/80">TIR &gt; WACC (9.45%)</span>
              </div>
              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                <p className="text-xs text-slate-400 uppercase tracking-wider">Payback Descontado</p>
                <p className="text-2xl font-bold text-white mt-1">3.8 Años</p>
                <span className="text-xs text-slate-400">Horizonte: 5 años</span>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-2">📌 Decisiones Estratégicas Recomendadas</h3>
              <ul className="list-disc list-inside text-slate-300 space-y-2 text-sm">
                <li><strong>Aceptar la inversión:</strong> El proyecto genera valor destruyendo la barrera del costo de oportunidad.</li>
                <li><strong>Estructura óptima:</strong> Mantener un nivel de endeudamiento del 60% aprovecha el escudo fiscal de la deuda corporativa.</li>
                <li><strong>Mitigación:</strong> Monitorear la variación del costo de materia prima que impacta la tasa de margen operativo.</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: EVALUACIÓN FINANCIERA */}
        {activeTab === 'evaluacion' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4">💡 Costo de Capital (WACC)</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Costo de la Deuda ($K_d$):</span>
                    <span className="font-semibold text-white">8.50%</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Tasa Impuestos Ecuador ($t$):</span>
                    <span className="font-semibold text-white">25.00%</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Costo Patrimonio ($K_e$):</span>
                    <span className="font-semibold text-white">14.10%</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Estructura (Deuda / Capital):</span>
                    <span className="font-semibold text-white">60% / 40%</span>
                  </div>
                  <div className="flex justify-between py-2 pt-3 font-bold text-base">
                    <span className="text-emerald-400">WACC Calculado:</span>
                    <span className="text-emerald-400">9.45%</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4">📊 Indicadores de Ingeniería Económica</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Valor Actual Neto (VAN):</span>
                    <span className="font-bold text-emerald-400">$3,842,150 USD</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Tasa Interna de Retorno (TIR):</span>
                    <span className="font-bold text-emerald-400">16.85%</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Relación Beneficio / Costo (B/C):</span>
                    <span className="font-semibold text-white">1.31</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Periodo de Recuperación Simple:</span>
                    <span className="font-semibold text-white">3.1 Años</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700">
                    <span className="text-slate-400">Payback Descontado:</span>
                    <span className="font-semibold text-white">3.8 Años</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RATIOS FINANCIEROS */}
        {activeTab === 'ratios' && (
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">📈 Diagnóstico Financiero (Holcim Ecuador)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900 text-xs text-slate-400 uppercase">
                  <tr>
                    <th className="p-3">Categoría</th>
                    <th className="p-3">Razón / Ratio</th>
                    <th className="p-3">Valor Obt.</th>
                    <th className="p-3">Interpretación Académica</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  <tr>
                    <td className="p-3 font-semibold text-emerald-400">Liquidez</td>
                    <td className="p-3">Razón Corriente</td>
                    <td className="p-3 font-bold text-white">1.42</td>
                    <td className="p-3 text-slate-400">Capacidad suficiente para cubrir obligaciones a corto plazo sin comprometer inventario.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-emerald-400">Endeudamiento</td>
                    <td className="p-3">Apalancamiento Total</td>
                    <td className="p-3 font-bold text-white">0.58</td>
                    <td className="p-3 text-slate-400">Estructura equilibrada, con el 58% de activos financiados con terceros.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-emerald-400">Rentabilidad</td>
                    <td className="p-3">ROA</td>
                    <td className="p-3 font-bold text-white">9.20%</td>
                    <td className="p-3 text-slate-400">Eficiencia operativa sólida en el uso del activo total para generar ganancias.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-emerald-400">Rentabilidad</td>
                    <td className="p-3">ROE (DuPont)</td>
                    <td className="p-3 font-bold text-white">18.40%</td>
                    <td className="p-3 text-slate-400">Alto rendimiento para el accionista impulsado por el margen de beneficio y apalancamiento.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: ESCENARIOS */}
        {activeTab === 'escenarios' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-red-900/50">
              <h3 className="text-lg font-bold text-red-400 mb-2">🔻 Escenario Pesimista</h3>
              <p className="text-xs text-slate-400 mb-4">Ventas -15%, Costos +10%</p>
              <div className="space-y-2 text-sm">
                <p><strong>VAN:</strong> <span className="text-red-400">-$410,200 USD</span></p>
                <p><strong>TIR:</strong> <span className="text-slate-300">8.10%</span></p>
                <p className="text-xs text-slate-400 mt-2">Recomendación: Implementar contratos a precio fijo con proveedores.</p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-emerald-500/50 bg-slate-800/90">
              <h3 className="text-lg font-bold text-emerald-400 mb-2">⭐ Escenario Base</h3>
              <p className="text-xs text-slate-400 mb-4">Proyección Normal del Mercado</p>
              <div className="space-y-2 text-sm">
                <p><strong>VAN:</strong> <span className="text-emerald-400">$3,842,150 USD</span></p>
                <p><strong>TIR:</strong> <span className="text-slate-300">16.85%</span></p>
                <p className="text-xs text-slate-400 mt-2">Recomendación: Proceder con la ejecución presupuestada.</p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-blue-900/50">
              <h3 className="text-lg font-bold text-blue-400 mb-2">🚀 Escenario Optimista</h3>
              <p className="text-xs text-slate-400 mb-4">Ventas +10%, Eficiencia Operativa</p>
              <div className="space-y-2 text-sm">
                <p><strong>VAN:</strong> <span className="text-blue-400">$6,910,000 USD</span></p>
                <p><strong>TIR:</strong> <span className="text-slate-300">22.40%</span></p>
                <p className="text-xs text-slate-400 mt-2">Recomendación: Evaluar aceleración de la Fase 2.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MULTIAGENTE */}
        {activeTab === 'agentes' && (
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-lg font-bold text-white">🤖 Sistema Multiagente Utilizado</h3>
            <p className="text-sm text-slate-300">
              El análisis fue generado mediante una arquitectura multiagente coordinada por el estudiante:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-700">
                <span className="font-bold text-emerald-400">1. Agente Coordinador</span>
                <p className="text-slate-400 text-xs mt-1">Sincronizó el flujo de trabajo y distribuyó tareas de análisis.</p>
              </div>
              <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-700">
                <span className="font-bold text-emerald-400">2. Agente Financiero & Valoración</span>
                <p className="text-slate-400 text-xs mt-1">Calculó flujos de caja, WACC y modelos de proyección a 5 años.</p>
              </div>
              <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-700">
                <span className="font-bold text-emerald-400">3. Agente Auditor & Riesgos</span>
                <p className="text-slate-400 text-xs mt-1">Validó consistencia de cálculos y ejecutó la simulación de escenarios.</p>
              </div>
              <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-700">
                <span className="font-bold text-emerald-400">4. Agente de Visualización</span>
                <p className="text-slate-400 text-xs mt-1">Estructuró la interfaz para el despliegue en Vercel.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-xs text-slate-500 border-t border-slate-800 pt-4">
        Proyecto Integrador — Finanzas Corporativas e Ingeniería Económica | Holcim Ecuador S.A.
      </footer>
    </div>
  );
}
