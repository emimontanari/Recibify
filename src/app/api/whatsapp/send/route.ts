import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { receiptId, recipientPhone, recipientName } = await request.json();

    if (!receiptId || !recipientPhone) {
      return NextResponse.json(
        { error: "receiptId y recipientPhone son requeridos" },
        { status: 400 }
      );
    }

    // Obtener datos del recibo
    const receipt = await db.recibo.findUnique({
      where: { id: receiptId },
      include: {
        issuer: {
          select: {
            name: true,
            email: true,
          }
        }
      }
    });

    if (!receipt) {
      return NextResponse.json(
        { error: "Recibo no encontrado" },
        { status: 404 }
      );
    }

    // Generar enlace de firma
    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const signatureLink = `${baseUrl}/sign/${receiptId}`;

    // Crear mensaje de WhatsApp
    const whatsappMessage = `📄 *RECIBO DIGITAL* 📄

Hola ${recipientName},

Te han enviado un recibo digital con los siguientes detalles:

🔹 *Número:* ${receipt.receiptNumber}
🔹 *Monto:* ${receipt.currency} ${receipt.amount}
🔹 *Concepto:* ${receipt.description}
🔹 *Categoría:* ${receipt.category}
🔹 *Fecha:* ${new Date(receipt.issueDate).toLocaleDateString()}

Para firmar el recibo digitalmente, haz clic en el siguiente enlace:
${signatureLink}

Este enlace es válido por 30 días.

---
Enviado por: ${receipt.issuer.name}
ReciboDigital - Tu sistema de recibos digitales`;

    // SIMULACIÓN: En un entorno real, aquí se usaría la API de WhatsApp
    // Por ejemplo: WhatsApp Business API, Twilio, etc.
    
    console.log("=== SIMULACIÓN DE ENVÍO POR WHATSAPP ===");
    console.log("Para:", recipientPhone);
    console.log("Mensaje:", whatsappMessage);
    console.log("Enlace de firma:", signatureLink);
    console.log("=====================================");

    // Simular delay de envío
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Actualizar estado del recibo
    await db.recibo.update({
      where: { id: receiptId },
      data: { whatsappSent: true }
    });

    return NextResponse.json({
      success: true,
      message: "Recibo enviado por WhatsApp exitosamente",
      data: {
        receiptId,
        recipientPhone,
        signatureLink,
        sentAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("Error al enviar por WhatsApp:", error);
    return NextResponse.json(
      { error: "Error al enviar el recibo por WhatsApp" },
      { status: 500 }
    );
  }
}