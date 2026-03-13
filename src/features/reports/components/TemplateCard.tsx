/**
 * TemplateCard Component
 * 
 * Tarjeta premium para selección de templates de reportes
 */

'use client'

import { motion } from 'framer-motion'
import type { ReportTemplate } from '../types'

interface TemplateCardProps {
  template: ReportTemplate
  selected?: boolean
  onSelect: (templateId: string) => void
}

export default function TemplateCard({ template, selected, onSelect }: TemplateCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(template.id)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative w-full p-6 rounded-2xl text-left transition-all
        ${
          selected
            ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-xl'
            : 'bg-white text-gray-900 hover:shadow-lg border-2 border-gray-100'
        }
      `}
    >
      {/* Badge de popularidad */}
      {template.popularity >= 80 && (
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
            ⭐ Popular
          </span>
        </div>
      )}

      {/* Icono y Nombre */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className={`
            w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-colors
            ${selected ? 'bg-white/20' : 'bg-gradient-to-br'}
          `}
          style={{
            backgroundColor: selected ? undefined : template.bgColor,
            backgroundImage: selected ? undefined : `linear-gradient(to bottom right, ${template.color}15, ${template.color}05)`,
          }}
        >
          {template.icon}
        </div>

        <div className="flex-1">
          <h3 className={`font-semibold text-lg mb-1 ${selected ? 'text-white' : 'text-gray-900'}`}>
            {template.name}
          </h3>
          <p className={`text-sm ${selected ? 'text-white/80' : 'text-gray-600'}`}>
            {template.category}
          </p>
        </div>
      </div>

      {/* Descripción */}
      <p className={`text-sm mb-4 ${selected ? 'text-white/90' : 'text-gray-600'}`}>
        {template.description}
      </p>

      {/* Features */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <span className={selected ? 'text-white/70' : 'text-gray-500'}>📊</span>
          <span className={selected ? 'text-white/90' : 'text-gray-700'}>
            {template.sections.length} secciones
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className={selected ? 'text-white/70' : 'text-gray-500'}>📄</span>
          <span className={selected ? 'text-white/90' : 'text-gray-700'}>
            Formatos: {template.supportedFormats.map(f => f.toUpperCase()).join(', ')}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className={selected ? 'text-white/70' : 'text-gray-500'}>⏱️</span>
          <span className={selected ? 'text-white/90' : 'text-gray-700'}>
            Genera en ~{template.estimatedTime}s
          </span>
        </div>
      </div>

      {/* Check indicator */}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute bottom-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </motion.div>
      )}
    </motion.button>
  )
}
