"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Plus, Search, Filter, Download, Eye, Send, Calendar, DollarSign, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ReceiptsManagement() {
  const [receipts, setReceipts] = useState<any[]>([]);
  const [filteredReceipts, setFilteredReceipts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Mock data for receipts
  useEffect(() => {
    const mockReceipts = [
      {
        id: "1",
        receiptNumber: "R-001",
        recipientName: "María García",
        recipientEmail: "maria@email.com",
        amount: 500,
        currency: "USD",
        category: "Servicios",
        status: "SIGNED",
        issueDate: "2024-01-15",
        dueDate: "2024-01-30",
        whatsappSent: true,
        signatureCount: 1,
      },
      {
        id: "2",
        receiptNumber: "R-002",
        recipientName: "Juan Pérez",
        recipientEmail: "juan@email.com",
        amount: 1200,
        currency: "USD",
        category: "Alquiler",
        status: "PENDING",
        issueDate: "2024-01-14",
        dueDate: "2024-01-28",
        whatsappSent: false,
        signatureCount: 0,
      },
      {
        id: "3",
        receiptNumber: "R-003",
        recipientName: "Ana López",
        recipientEmail: "ana@email.com",
        amount: 350,
        currency: "USD",
        category: "Productos",
        status: "SIGNED",
        issueDate: "2024-01-13",
        dueDate: "2024-01-27",
        whatsappSent: true,
        signatureCount: 1,
      },
      {
        id: "4",
        receiptNumber: "R-004",
        recipientName: "Carlos Ruiz",
        recipientEmail: "carlos@email.com",
        amount: 800,
        currency: "USD",
        category: "Honorarios",
        status: "PENDING",
        issueDate: "2024-01-12",
        dueDate: "2024-01-26",
        whatsappSent: true,
        signatureCount: 0,
      },
      {
        id: "5",
        receiptNumber: "R-005",
        recipientName: "Laura Martínez",
        recipientEmail: "laura@email.com",
        amount: 2500,
        currency: "USD",
        category: "Préstamos",
        status: "PAID",
        issueDate: "2024-01-10",
        dueDate: "2024-01-24",
        whatsappSent: true,
        signatureCount: 1,
      },
      {
        id: "6",
        receiptNumber: "R-006",
        recipientName: "Pedro Gómez",
        recipientEmail: "pedro@email.com",
        amount: 150,
        currency: "USD",
        category: "Donaciones",
        status: "SIGNED",
        issueDate: "2024-01-08",
        dueDate: "2024-01-22",
        whatsappSent: false,
        signatureCount: 1,
      },
    ];
    setReceipts(mockReceipts);
    setFilteredReceipts(mockReceipts);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = receipts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(receipt =>
        receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        receipt.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        receipt.recipientEmail.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(receipt => receipt.status === statusFilter);
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(receipt => receipt.category === categoryFilter);
    }

    // Date filter
    if (dateFilter !== "all") {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateFilter) {
        case "7days":
          filterDate.setDate(now.getDate() - 7);
          break;
        case "30days":
          filterDate.setDate(now.getDate() - 30);
          break;
        case "90days":
          filterDate.setDate(now.getDate() - 90);
          break;
      }
      
      filtered = filtered.filter(receipt => 
        new Date(receipt.issueDate) >= filterDate
      );
    }

    setFilteredReceipts(filtered);
    setCurrentPage(1);
  }, [receipts, searchTerm, statusFilter, categoryFilter, dateFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredReceipts.length / itemsPerPage);
  const paginatedReceipts = filteredReceipts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "SIGNED":
        return <Badge className="bg-green-100 text-green-800">Firmado</Badge>;
      case "PENDING":
        return <Badge className="bg-yellow-100 text-yellow-800">Pendiente</Badge>;
      case "PAID":
        return <Badge className="bg-blue-100 text-blue-800">Pagado</Badge>;
      case "CANCELLED":
        return <Badge className="bg-red-100 text-red-800">Cancelado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleSendWhatsApp = async (receiptId: string, recipientPhone: string, recipientName: string) => {
    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          receiptId,
          recipientPhone,
          recipientName,
        }),
      });

      const result = await response.json();
      
      if (response.ok) {
        alert("Recibo enviado por WhatsApp exitosamente");
        // Actualizar el estado local para mostrar que se envió
        setReceipts(prev => prev.map(r => 
          r.id === receiptId ? { ...r, whatsappSent: true } : r
        ));
      } else {
        alert("Error al enviar por WhatsApp: " + result.error);
      }
    } catch (error) {
      console.error("Error al enviar WhatsApp:", error);
      alert("Error al enviar por WhatsApp");
    }
  };

  const handleDownload = (receiptId: string) => {
    // Simulación de descarga
    alert(`Descargando recibo ${receiptId}...`);
    // Aquí iría la lógica real de descarga
  };

  const categories = ["all", ...Array.from(new Set(receipts.map(r => r.category)))];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">ReciboDigital</span>
            </div>
          </div>
          <Link href="/receipts/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Recibo
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gestión de Recibos
          </h1>
          <p className="text-gray-600">
            Administra todos tus recibos digitales con filtros avanzados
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
              <div className="text-2xl font-bold">{filteredReceipts.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {filteredReceipts.filter(r => r.status === "PENDING").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Firmados</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {filteredReceipts.filter(r => r.status === "SIGNED").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recaudado</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${filteredReceipts.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Buscar</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar por número, nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Estado</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos los estados" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="PENDING">Pendiente</SelectItem>
                    <SelectItem value="SIGNED">Firmado</SelectItem>
                    <SelectItem value="PAID">Pagado</SelectItem>
                    <SelectItem value="CANCELLED">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Categoría</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas las categorías" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category === "all" ? "Todas" : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha</label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas las fechas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="7days">Últimos 7 días</SelectItem>
                    <SelectItem value="30days">Últimos 30 días</SelectItem>
                    <SelectItem value="90days">Últimos 90 días</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Receipts Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recibos ({filteredReceipts.length})</CardTitle>
            <CardDescription>
              Lista de todos tus recibos con los filtros aplicados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número</TableHead>
                    <TableHead>Destinatario</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>WhatsApp</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedReceipts.map((receipt) => (
                    <TableRow key={receipt.id}>
                      <TableCell className="font-medium">
                        {receipt.receiptNumber}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{receipt.recipientName}</div>
                          <div className="text-sm text-gray-500">{receipt.recipientEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-semibold">
                          ${receipt.amount.toLocaleString()} {receipt.currency}
                        </div>
                      </TableCell>
                      <TableCell>{receipt.category}</TableCell>
                      <TableCell>{getStatusBadge(receipt.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{new Date(receipt.issueDate).toLocaleDateString()}</div>
                          {receipt.dueDate && (
                            <div className="text-gray-500">
                              Vence: {new Date(receipt.dueDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {receipt.whatsappSent ? (
                          <Badge variant="outline" className="text-green-600">
                            Enviado
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-gray-500">
                            No enviado
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSendWhatsApp(receipt.id, receipt.recipientPhone, receipt.recipientName)}
                          >
                            <Send className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(receipt.id)}
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">
                  Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredReceipts.length)} de {filteredReceipts.length} recibos
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="px-3 py-1 text-sm">
                    Página {currentPage} de {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}