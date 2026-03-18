
"use client";

import { useState } from 'react';
import { Card } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import {
  User,
  Building2,
  Bell,
  Shield,
  Save,
  MapPin,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';

// Main SettingsPage component
const TABS = [
  { id: 'profile', name: 'Perfil', icon: User },
  { id: 'company', name: 'Empresa', icon: Building2 },
  { id: 'notifications', name: 'Notificaciones', icon: Bell },
  { id: 'security', name: 'Seguridad', icon: Shield },
  { id: 'users', name: 'Usuarios', icon: User },
];

function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  return (
    <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
      {/* Sidebar con tabs */}
      <Card className="h-fit p-4">
        <nav className="space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </Card>

      {/* Contenido principal */}
      <div className="space-y-6">
        {activeTab === 'profile' && <div>Perfil</div>}
        {activeTab === 'company' && <CompanySettings />}
        {activeTab === 'notifications' && <NotificationSettings />}
        {activeTab === 'security' && <SecuritySettings />}
        {activeTab === 'users' && <div>Usuarios</div>}
      </div>
    </div>
  );
}

export default SettingsPage;

function CompanySettings() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Información de la Empresa</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Configura los datos de tu finca u operación ganadera
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Nombre de la finca
          </label>
          <Input defaultValue="Finca La Esperanza" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Identificación Fiscal</label>
            <Input defaultValue="3-101-123456" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Teléfono</label>
            <Input defaultValue="+506 2222-2222" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Dirección
          </label>
          <Input defaultValue="Santa Cruz, Guanacaste, Costa Rica" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Sitio web
          </label>
          <Input defaultValue="https://fincalaesperanza.com" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Zona horaria</label>
          <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option>America/Costa_Rica (GMT-6)</option>
            <option>America/Mexico_City (GMT-6)</option>
            <option>America/Bogota (GMT-5)</option>
          </select>
        </div>

        <div className="flex justify-end">
          <Button className="gap-2">
            <Save className="h-4 w-4" />
            Guardar cambios
          </Button>
        </div>
      </div>
    </Card>
  )
}

function NotificationSettings() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Preferencias de Notificación</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Controla cómo y cuándo recibes notificaciones
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Alertas del Sistema</h3>
          {[
            {
              label: 'Alertas críticas de salud animal',
              description: 'Notificaciones inmediatas sobre problemas de salud',
            },
            {
              label: 'Alertas de inventario bajo',
              description: 'Cuando el stock de productos esté por debajo del mínimo',
            },
            {
              label: 'Recordatorios de eventos',
              description: 'Vacunaciones, revisiones y otros eventos programados',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start justify-between rounded-lg border p-4"
            >
              <div className="flex-1">
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" defaultChecked />
                <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-green-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300"></div>
              </label>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Canales de Notificación</h3>
          {[
            { label: 'Notificaciones por email', icon: Mail },
            { label: 'Notificaciones push', icon: Bell },
            { label: 'Notificaciones SMS', icon: Phone },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <p className="font-medium">{item.label}</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    defaultChecked
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-green-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300"></div>
                </label>
              </div>
            )
          })}
        </div>

        <div className="flex justify-end">
          <Button className="gap-2">
            <Save className="h-4 w-4" />
            Guardar preferencias
          </Button>
        </div>
      </div>
    </Card>
  )
}

function SecuritySettings() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Seguridad y Acceso</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Gestiona tu contraseña y opciones de seguridad
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Cambiar Contraseña</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Contraseña actual</label>
              <Input type="password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Nueva contraseña</label>
              <Input type="password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Confirmar nueva contraseña
              </label>
              <Input type="password" />
            </div>
            <Button>Actualizar contraseña</Button>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="mb-4 text-sm font-semibold">
            Autenticación de Dos Factores
          </h3>
          <div className="rounded-lg border p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium">
                  Autenticación de dos factores (2FA)
                </p>
                <p className="text-sm text-muted-foreground">
                  Añade una capa adicional de seguridad a tu cuenta
                </p>
              </div>
              <Button variant="outline" size="sm">
                Activar
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="mb-4 text-sm font-semibold">Sesiones Activas</h3>
          <div className="space-y-3">
            {[
              {
                device: 'MacBook Pro',
                location: 'San José, Costa Rica',
                lastActive: 'Ahora',
                current: true,
              },
              {
                device: 'iPhone 15',
                location: 'San José, Costa Rica',
                lastActive: 'Hace 2 horas',
                current: false,
              },
            ].map((session, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">
                    {session.device}
                    {session.current && (
                      <span className="ml-2 text-xs text-green-600">
                        (Esta sesión)
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {session.location} • {session.lastActive}
                  </p>
                </div>
                {!session.current && (
                  <Button variant="ghost" size="sm">
                    Cerrar sesión
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
