import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { planId, billingCycle } = await request.json();

    if (!planId || !billingCycle) {
      return NextResponse.json(
        { error: "planId y billingCycle son requeridos" },
        { status: 400 }
      );
    }

    // Validar que el plan exista
    const validPlans = ["free", "professional", "business"];
    if (!validPlans.includes(planId)) {
      return NextResponse.json(
        { error: "Plan inválido" },
        { status: 400 }
      );
    }

    // Precios de los planes
    const planPrices = {
      free: { monthly: 0, yearly: 0 },
      professional: { monthly: 19, yearly: 190 },
      business: { monthly: 49, yearly: 490 },
    };

    const price = planPrices[planId as keyof typeof planPrices][billingCycle];

    // SIMULACIÓN: En un entorno real, aquí se integraría con una pasarela de pago
    // como Stripe, Mercado Pago, PayPal, etc.
    
    console.log("=== SIMULACIÓN DE CREACIÓN DE SUSCRIPCIÓN ===");
    console.log("Plan:", planId);
    console.log("Ciclo de facturación:", billingCycle);
    console.log("Precio:", price);
    console.log("=============================================");

    // Simular respuesta de pasarela de pago
    const mockCheckoutUrl = `https://checkout.stripe.com/pay/mock-session-${Date.now()}`;
    
    // Calcular fecha de vencimiento
    const now = new Date();
    const endDate = new Date(now);
    
    if (billingCycle === "monthly") {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // En un entorno real, aquí se:
    // 1. Crearía una sesión de checkout en Stripe/Mercado Pago
    // 2. Guardaría la información de la suscripción en la base de datos
    // 3. Devolvería la URL de checkout al cliente
    
    // Por ahora, simulamos la respuesta
    const subscriptionData = {
      id: `sub_${Date.now()}`,
      planId,
      billingCycle,
      price,
      status: price === 0 ? "active" : "pending_payment",
      startDate: now.toISOString(),
      endDate: endDate.toISOString(),
      checkoutUrl: price > 0 ? mockCheckoutUrl : null,
    };

    return NextResponse.json({
      success: true,
      message: "Suscripción creada exitosamente",
      subscription: subscriptionData,
    });

  } catch (error) {
    console.error("Error al crear suscripción:", error);
    return NextResponse.json(
      { error: "Error al crear la suscripción" },
      { status: 500 }
    );
  }
}