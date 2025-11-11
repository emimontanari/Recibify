"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, ArrowLeft, Crown, Zap, Users, FileText, Shield, HeadphonesIcon } from "lucide-react";
import Link from "next/link";

export default function PlansPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "free",
      name: "Gratis",
      description: "Perfecto para empezar",
      icon: FileText,
      price: {
        monthly: 0,
        yearly: 0,
      },
      features: [
        "5 recibos al mes",
        "Envío por WhatsApp",
        "Firma digital",
        "Almacenamiento 30 días",
        "Soporte básico por email",
      ],
      limitations: [
        "Sin reportes avanzados",
        "Sin filtros personalizados",
        "Sin API access",
      ],
      popular: false,
      buttonText: "Comenzar Gratis",
      buttonVariant: "outline" as const,
    },
    {
      id: "professional",
      name: "Profesional",
      description: "Para freelancers y pequeñas empresas",
      icon: Zap,
      price: {
        monthly: 19,
        yearly: 190, // 2 meses gratis
      },
      features: [
        "50 recibos al mes",
        "Todas las funciones gratis",
        "Almacenamiento 1 año",
        "Filtros avanzados",
        "Reportes básicos",
        "Exportación PDF/Excel",
        "Soporte prioritario",
      ],
      limitations: [],
      popular: true,
      buttonText: "Elegir Profesional",
      buttonVariant: "default" as const,
    },
    {
      id: "business",
      name: "Empresarial",
      description: "Para empresas en crecimiento",
      icon: Crown,
      price: {
        monthly: 49,
        yearly: 490, // 2 meses gratis
      },
      features: [
        "Recibos ilimitados",
        "Todas las funciones pro",
        "Almacenamiento ilimitado",
        "Usuarios múltiples (hasta 10)",
        "Reportes avanzados",
        "API access",
        "Integraciones personalizadas",
        "Soporte 24/7",
        "SLA garantizado",
        "Personalización de marca",
      ],
      limitations: [],
      popular: false,
      buttonText: "Contactar Ventas",
      buttonVariant: "outline" as const,
    },
  ];

  const handlePlanSelect = async (planId: string) => {
    setSelectedPlan(planId);
    
    if (planId === "business") {
      // Para el plan empresarial, redirigir a contacto
      window.location.href = "mailto:ventas@recibodigital.com?subject=Interés en Plan Empresarial";
      return;
    }

    try {
      // Aquí iría la lógica de integración con pasarela de pago
      // Por ejemplo: Stripe, Mercado Pago, etc.
      
      const response = await fetch('/api/subscriptions/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planId,
          billingCycle,
        }),
      });

      const result = await response.json();
      
      if (response.ok) {
        // Redirigir a la pasarela de pago
        if (result.checkoutUrl) {
          window.location.href = result.checkoutUrl;
        } else {
          alert("Redirigiendo al proceso de pago...");
        }
      } else {
        alert("Error al procesar la solicitud: " + result.error);
      }
    } catch (error) {
      console.error("Error al seleccionar plan:", error);
      alert("Error al procesar la solicitud");
    }
    
    setSelectedPlan(null);
  };

  const getDiscount = () => {
    return billingCycle === "yearly" ? "Ahorra 17%" : "";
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
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Elige tu Plan
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Escala tu negocio con nuestros planes flexibles
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${billingCycle === "monthly" ? "font-semibold" : "text-gray-500"}`}>
              Mensual
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingCycle === "yearly" ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm ${billingCycle === "yearly" ? "font-semibold" : "text-gray-500"}`}>
              Anual
            </span>
            {billingCycle === "yearly" && (
              <Badge className="bg-green-100 text-green-800 ml-2">
                {getDiscount()}
              </Badge>
            )}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const monthlyPrice = plan.price.monthly;
            const yearlyPrice = plan.price.yearly;
            const displayPrice = billingCycle === "monthly" ? monthlyPrice : yearlyPrice;
            const periodText = billingCycle === "monthly" ? "/mes" : "/año";

            return (
              <Card
                key={plan.id}
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary shadow-lg scale-105"
                    : "border-2 border-gray-200 hover:border-primary transition-colors"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Más Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  
                  <div className="mt-4">
                    <div className="text-4xl font-bold">
                      ${displayPrice}
                      <span className="text-lg text-gray-500">{periodText}</span>
                    </div>
                    {billingCycle === "yearly" && monthlyPrice > 0 && (
                      <div className="text-sm text-gray-500">
                        Equivale a ${Math.floor(yearlyPrice / 12)}/mes
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-center gap-3 opacity-60">
                        <div className="h-5 w-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
                        <span className="text-sm text-gray-500">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="w-full"
                    variant={plan.buttonVariant}
                    onClick={() => handlePlanSelect(plan.id)}
                    disabled={selectedPlan === plan.id}
                  >
                    {selectedPlan === plan.id ? "Procesando..." : plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Preguntas Frecuentes
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: "¿Puedo cambiar de plan en cualquier momento?",
                answer: "Sí, puedes actualizar o bajar tu plan en cualquier momento. Los cambios se reflejarán en tu próximo ciclo de facturación."
              },
              {
                question: "¿Qué métodos de pago aceptan?",
                answer: "Aceptamos tarjetas de crédito/débito, transferencias bancarias y pagos digitales como Mercado Pago y PayPal."
              },
              {
                question: "¿Hay un período de prueba?",
                answer: "El plan Gratis es nuestra versión de prueba. También ofrecemos 14 días de garantía de devolución en los planes de pago."
              },
              {
                question: "¿Mis datos están seguros?",
                answer: "Sí, utilizamos encriptación de nivel bancario y cumplimos con las normativas de protección de datos como GDPR y Ley de Protección de Datos Personales."
              },
              {
                question: "¿Puedo cancelar mi suscripción?",
                answer: "Sí, puedes cancelar tu suscripción en cualquier momento sin penalidades. Seguirás teniendo acceso hasta el final del período facturado."
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">
            ¿Necesitas una solución personalizada?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contáctanos para discutir tus necesidades específicas
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
            <HeadphonesIcon className="h-5 w-5 mr-2" />
            Contactar Soporte
          </Button>
        </div>
      </div>
    </div>
  );
}