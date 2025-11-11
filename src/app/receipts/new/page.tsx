"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileText, ArrowLeft, Save, Send, Calendar, DollarSign, User, Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function NewReceipt() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    recipientPhone: "",
    amount: "",
    currency: "USD",
    description: "",
    category: "",
    paymentMethod: "",
    dueDate: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    "Alquiler",
    "Servicios", 
    "Productos",
    "Honorarios",
    "Préstamos",
    "Reembolsos",
    "Donaciones",
    "Otros"
  ];

  const paymentMethods = [
    "Efectivo",
    "Transferencia bancaria",
    "Tarjeta de crédito/débito",
    "Mercado Pago",
    "PayPal",
    "Criptomonedas",
    "Otro"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Aquí iría la lógica para guardar el recibo en la base de datos
      const receiptData = {
        ...formData,
        amount: parseFloat(formData.amount),
        receiptNumber: `R-${Date.now()}`,
        issueDate: new Date().toISOString(),
      };

      console.log("Guardando recibo:", receiptData);
      
      // Simulación de guardado exitoso
      setTimeout(() => {
        alert("Recibo creado exitosamente");
        router.push("/dashboard");
      }, 1000);

    } catch (error) {
      console.error("Error al crear recibo:", error);
      alert("Error al crear el recibo");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndSend = async () => {
    // Primero guardar el recibo
    const receiptData = {
      ...formData,
      amount: parseFloat(formData.amount),
      receiptNumber: `R-${Date.now()}`,
      issueDate: new Date().toISOString(),
    };

    console.log("Guardando recibo:", receiptData);
    
    // Simulación de guardado exitoso
    alert("Recibo creado exitosamente");
    
    // Luego enviar por WhatsApp si hay teléfono
    if (formData.recipientPhone) {
      try {
        const response = await fetch('/api/whatsapp/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            receiptId: receiptData.receiptNumber,
            recipientPhone: formData.recipientPhone,
            recipientName: formData.recipientName,
          }),
        });

        const result = await response.json();
        
        if (response.ok) {
          alert("Recibo enviado por WhatsApp exitosamente");
        } else {
          alert("Error al enviar por WhatsApp: " + result.error);
        }
      } catch (error) {
        console.error("Error al enviar WhatsApp:", error);
        alert("Error al enviar por WhatsApp");
      }
    } else {
      alert("Recibo guardado. No se envió por WhatsApp porque no hay teléfono del destinatario.");
    }
    
    router.push("/dashboard");
  };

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
          <div className="flex items-center gap-4">
            <Badge variant="outline">Borrador</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Crear Nuevo Recibo
          </h1>
          <p className="text-gray-600">
            Completa los datos para generar un recibo digital profesional
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Recipient Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Información del Destinatario
              </CardTitle>
              <CardDescription>
                Datos de la persona o empresa que recibirá el recibo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="recipientName">Nombre completo *</Label>
                  <Input
                    id="recipientName"
                    name="recipientName"
                    placeholder="María García"
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="recipientEmail">Email</Label>
                  <Input
                    id="recipientEmail"
                    name="recipientEmail"
                    type="email"
                    placeholder="maria@email.com"
                    value={formData.recipientEmail}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientPhone">Teléfono</Label>
                <Input
                  id="recipientPhone"
                  name="recipientPhone"
                  type="tel"
                  placeholder="+54 9 11 1234-5678"
                  value={formData.recipientPhone}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
          </Card>

          {/* Receipt Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Detalles del Recibo
              </CardTitle>
              <CardDescription>
                Información sobre el pago y el recibo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Monto *</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    placeholder="100.00"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Moneda</Label>
                  <Select value={formData.currency} onValueChange={(value) => handleSelectChange("currency", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar moneda" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - Dólar</SelectItem>
                      <SelectItem value="ARS">ARS - Peso Argentino</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="BRL">BRL - Real Brasileño</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Categoría *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleSelectChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción del pago *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Descripción detallada del concepto de pago..."
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Método de pago</Label>
                  <Select value={formData.paymentMethod} onValueChange={(value) => handleSelectChange("paymentMethod", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar método" />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem key={method} value={method}>
                          {method}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dueDate">Fecha de vencimiento (opcional)</Label>
                  <Input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas adicionales</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Notas, términos y condiciones, etc..."
                  rows={2}
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard")}
            >
              Cancelar
            </Button>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-[150px]"
            >
              {isSubmitting ? (
                "Guardando..."
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Borrador
                </>
              )}
            </Button>

            <Button
              type="button"
              onClick={handleSaveAndSend}
              disabled={isSubmitting}
              className="min-w-[150px]"
            >
              {isSubmitting ? (
                "Procesando..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Guardar y Enviar
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}