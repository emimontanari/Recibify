"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus, Search, Filter, Download, TrendingUp, Users, DollarSign } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">ReciboDigital</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost">Configuración</Button>
            <Button variant="outline">Cerrar Sesión</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Bienvenido a tu Dashboard!
          </h1>
          <p className="text-gray-600">
            Gestiona tus recibos digitales de forma sencilla y rápida
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recibos</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">
                +2 desde el mes pasado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">
                Esperando firma
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Firmados</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">
                Completados este mes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recaudado</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,450</div>
              <p className="text-xs text-muted-foreground">
                +20% vs mes anterior
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
              <CardDescription>
                Crea y gestiona tus recibos al instante
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/receipts/new">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Crear Nuevo Recibo
                </Button>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline">
                  <Search className="h-4 w-4 mr-2" />
                  Buscar
                </Button>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtrar
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Plan Actual</CardTitle>
              <CardDescription>
                Administra tu suscripción
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Plan Gratis</span>
                <Badge variant="secondary">Activo</Badge>
              </div>
              <div className="text-sm text-gray-600">
                <p>5 recibos este mes</p>
                <p>3 recibos disponibles</p>
              </div>
              <Link href="/plans">
                <Button variant="outline" className="w-full">
                  Actualizar Plan
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Receipts */}
        <Card>
          <CardHeader>
            <CardTitle>Recibos Recientes</CardTitle>
            <CardDescription>
              Tus últimos recibos creados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: 1, number: "R-001", recipient: "María García", amount: "$500", status: "signed", date: "2024-01-15" },
                { id: 2, number: "R-002", recipient: "Juan Pérez", amount: "$1,200", status: "pending", date: "2024-01-14" },
                { id: 3, number: "R-003", recipient: "Ana López", amount: "$350", status: "signed", date: "2024-01-13" },
                { id: 4, number: "R-004", recipient: "Carlos Ruiz", amount: "$800", status: "pending", date: "2024-01-12" },
              ].map((receipt) => (
                <div key={receipt.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{receipt.number}</p>
                    <p className="text-sm text-gray-600">{receipt.recipient}</p>
                    <p className="text-xs text-gray-500">{receipt.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{receipt.amount}</p>
                    <Badge 
                      variant={receipt.status === "signed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {receipt.status === "signed" ? "Firmado" : "Pendiente"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/receipts">
                <Button variant="outline" className="w-full">
                  Ver todos los recibos
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}