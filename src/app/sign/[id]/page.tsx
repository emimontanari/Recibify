"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Check, X, Calendar, DollarSign, User, Mail, Phone, PenTool } from "lucide-react";

export default function SignaturePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);
  const [signerData, setSignerData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);

  // Simulación de carga de datos del recibo
  useEffect(() => {
    // Simular datos del recibo
    const mockReceipt = {
      id: params.id,
      receiptNumber: "R-001",
      issuer: {
        name: "Juan Pérez",
        email: "juan@email.com",
        phone: "+54 9 11 1234-5678",
      },
      recipientName: "María García",
      recipientEmail: "maria@email.com",
      recipientPhone: "+54 9 11 9876-5432",
      amount: 500,
      currency: "USD",
      description: "Pago por servicios de consultoría en desarrollo web",
      category: "Servicios",
      issueDate: "2024-01-15",
      dueDate: "2024-01-30",
      status: "PENDING",
    };
    setReceiptData(mockReceipt);
  }, [params.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSign = async () => {
    if (!signerData.name || !signerData.email) {
      alert("Por favor completa tu nombre y email");
      return;
    }

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const imageData = canvas.toDataURL();
        if (imageData === "data:,") {
          alert("Por favor firma en el área designada");
          return;
        }

        setIsSubmitting(true);

        try {
          // Aquí iría la lógica para guardar la firma en la base de datos
          const signatureData = {
            receiptId: receiptData?.id,
            signerName: signerData.name,
            signerEmail: signerData.email,
            signerPhone: signerData.phone,
            signatureData: imageData,
            ipAddress: "127.0.0.1", // Simulación
            userAgent: navigator.userAgent,
            status: "SIGNED",
            signedAt: new Date().toISOString(),
          };

          console.log("Guardando firma:", signatureData);

          // Simulación de guardado exitoso
          setTimeout(() => {
            setHasSigned(true);
            setIsSubmitting(false);
          }, 1000);

        } catch (error) {
          console.error("Error al firmar:", error);
          alert("Error al procesar la firma");
          setIsSubmitting(false);
        }
      }
    }
  };

  const handleReject = async () => {
    setIsSubmitting(true);

    try {
      // Aquí iría la lógica para rechazar el recibo
      const rejectData = {
        receiptId: receiptData?.id,
        signerName: signerData.name || "Anónimo",
        signerEmail: signerData.email || "anónimo@email.com",
        status: "REJECTED",
        signedAt: new Date().toISOString(),
      };

      console.log("Rechazando recibo:", rejectData);

      // Simulación de rechazo exitoso
      setTimeout(() => {
        alert("Recibo rechazado. Se ha notificado al emisor.");
        router.push("/");
      }, 1000);

    } catch (error) {
      console.error("Error al rechazar:", error);
      alert("Error al procesar el rechazo");
      setIsSubmitting(false);
    }
  };

  if (!receiptData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Cargando recibo...</p>
        </div>
      </div>
    );
  }

  if (hasSigned) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-600">¡Firma Exitosa!</CardTitle>
            <CardDescription>
              El recibo ha sido firmado digitalmente y se ha notificado al emisor.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => router.push("/")} className="w-full">
              Ir a ReciboDigital
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">ReciboDigital</span>
          </div>
          <Badge variant="outline">Pendiente de Firma</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Recibo Digital para Firmar
          </h1>
          <p className="text-gray-600">
            Por favor revisa los detalles del recibo y firma para confirmar el acuerdo
          </p>
        </div>

        {/* Receipt Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Detalles del Recibo</span>
              <Badge variant="outline">{receiptData.receiptNumber}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Issuer Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Emisor</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.issuer.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.issuer.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.issuer.phone}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Recipient Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Destinatario</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.recipientName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.recipientEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>{receiptData.recipientPhone}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Payment Details */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Detalles del Pago</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monto:</span>
                  <span className="font-semibold text-lg">
                    {receiptData.currency} {receiptData.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Categoría:</span>
                  <span>{receiptData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha de emisión:</span>
                  <span>{new Date(receiptData.issueDate).toLocaleDateString()}</span>
                </div>
                {receiptData.dueDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fecha de vencimiento:</span>
                    <span>{new Date(receiptData.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Descripción</h3>
              <p className="text-gray-600">{receiptData.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Signer Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Tus Datos</CardTitle>
            <CardDescription>
              Por favor confirma tus datos para la firma
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre completo *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Tu nombre completo"
                  value={signerData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="tu@email.com"
                  value={signerData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Teléfono</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+54 9 11 1234-5678"
                  value={signerData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Signature Area */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PenTool className="h-5 w-5" />
              Firma Digital
            </CardTitle>
            <CardDescription>
              Dibuja tu firma en el área de abajo para confirmar el recibo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <canvas
                ref={canvasRef}
                width={600}
                height={200}
                className="w-full border border-gray-300 rounded cursor-crosshair bg-white"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            </div>
            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={clearSignature}>
                Limpiar Firma
              </Button>
              <p className="text-sm text-gray-500">
                Usa el mouse o dedo para dibujar tu firma
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            onClick={handleReject}
            disabled={isSubmitting}
            className="min-w-[150px]"
          >
            <X className="h-4 w-4 mr-2" />
            Rechazar
          </Button>
          
          <Button
            onClick={handleSign}
            disabled={isSubmitting}
            className="min-w-[150px]"
          >
            {isSubmitting ? (
              "Procesando..."
            ) : (
              <>
                <Check className="h-4 w-4 mr-2" />
                Firmar Recibo
              </>
            )}
          </Button>
        </div>

        {/* Legal Notice */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            Al firmar este recibo, confirmas que has recibido el monto especificado 
            y estás de acuerdo con los términos descritos. Esta firma digital tiene 
            validez legal y será almacenada como prueba del acuerdo.
          </p>
        </div>
      </div>
    </div>
  );
}