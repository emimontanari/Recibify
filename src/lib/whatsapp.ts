// WhatsApp helper functions

export interface WhatsAppSendData {
  receiptId: string;
  recipientPhone: string;
  recipientName: string;
}

export const sendWhatsAppReceipt = async (data: WhatsAppSendData) => {
  try {
    const response = await fetch('/api/whatsapp/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Error al enviar por WhatsApp');
    }

    return result;
  } catch (error) {
    console.error('Error en sendWhatsAppReceipt:', error);
    throw error;
  }
};

// Formatear número de teléfono para WhatsApp
export const formatPhoneNumberForWhatsApp = (phone: string): string => {
  // Eliminar caracteres no numéricos excepto +
  let formatted = phone.replace(/[^\d+]/g, '');
  
  // Si no empieza con +, agregar código de país (ej: +54 para Argentina)
  if (!formatted.startsWith('+')) {
    // Eliminar el 0 inicial si existe
    if (formatted.startsWith('0')) {
      formatted = formatted.substring(1);
    }
    formatted = '+54' + formatted;
  }
  
  return formatted;
};

// Generar enlace directo de WhatsApp
export const generateWhatsAppLink = (phone: string, message: string): string => {
  const formattedPhone = formatPhoneNumberForWhatsApp(phone);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${formattedPhone.replace('+', '')}?text=${encodedMessage}`;
};