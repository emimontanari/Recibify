# 📱 Aplicación de Recibos Digitales Rápidos

## 📋 Descripción del Proyecto

Aplicación web para digitalizar recibos informales, permitiendo a usuarios individuales y empresas:

- Crear recibos digitales de forma rápida y sencilla
- Enviar recibos por WhatsApp
- Obtener firma digital del receptor
- Almacenar y organizar todos los recibos (por estado, rubro, fecha)
- Gestionar diferentes planes de suscripción (gratuito y pagos)

**Objetivo principal:** Digitalizar información que normalmente se pierde en recibos manuales, haciéndolo de manera simple y práctica.

---

## 🎯 Análisis del Proyecto

### ✅ Fortalezas

- Resuelve un problema real y cotidiano
- La simplicidad es clave (digitalizar algo manual que se pierde)
- Envío por WhatsApp es brillante (la gente ya está ahí)
- Modelo freemium tiene sentido comercial
- Potencial especial en mercados como Argentina/LATAM

### 💡 Funcionalidades Core Recomendadas

#### Esenciales

- **Plantillas personalizables** de recibos (por rubros: limpieza, construcción, servicios, etc.)
- **Firma digital simple** - con el dedo en pantalla + timestamp + geolocalización opcional
- **Envío por WhatsApp** con link directo
- **Exportación a PDF y Excel** (para contadores)
- **Panel simple de estadísticas** - gastos/ingresos por mes, por categoría
- **Búsqueda rápida** por nombre, monto, fecha
- **Filtros avanzados** por estado, categoría, rango de fechas

#### Adicionales

- **Opción de agregar fotos** al recibo (trabajo realizado, producto entregado)
- **Recordatorios automáticos** de pagos pendientes
- **Modo offline** que sincronice después
- **Múltiples usuarios/equipos** (para versión empresarial)
- **Integraciones** con sistemas contables

#### Feature Premium

- **Link de pago integrado** en el recibo (Mercado Pago/Stripe) - diferenciador importante

---

## 🎨 Modelo de Negocio (Freemium)

### Plan Gratuito

- 5-10 recibos por mes
- Funciones básicas
- Marca de agua en PDFs

### Plan Básico (Pago)

- Recibos ilimitados
- Plantillas personalizables
- Sin marca de agua
- Exportación a Excel
- Soporte prioritario

### Plan Premium (Pago)

- Todo lo anterior
- Múltiples usuarios (equipos)
- Reportes avanzados
- Link de pago integrado
- Integraciones con sistemas contables
- API access

---

## 🛠️ Stack Tecnológico - Opción Full Development

### Frontend

- **Next.js 14/15** (App Router) - Framework principal
- **React** - Biblioteca de componentes
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos rápidos y responsive
- **Shadcn/ui** o **Radix UI** - Componentes accesibles y profesionales
- **React Hook Form** + **Zod** - Formularios y validación

### Backend/Base de datos

- **Next.js API Routes** o **tRPC** - Backend
- **Prisma** - ORM (Object-Relational Mapping)
- **PostgreSQL** - Base de datos principal
  - Hosting: Supabase o Railway
  - Alternativa: **MongoDB** (NoSQL)

### Autenticación

- **NextAuth.js** (Auth.js v5) - Solución completa
- Alternativas:
  - **Clerk** - Más fácil pero pago después de límite
  - **Supabase Auth** - Si usas Supabase

### Almacenamiento de archivos

- **Cloudinary** - Para PDFs, imágenes, firmas (recomendado)
- Alternativas:
  - **Supabase Storage** - Económico y simple
  - **AWS S3** - Más control

### Generación de PDFs

- **@react-pdf/renderer** - Genera PDFs con React (recomendado)
- Alternativas:
  - **jsPDF** - Más simple pero menos flexible
  - **Puppeteer** - PDFs muy customizados

### Pasarela de pagos

- **Stripe** - La más completa y documentada
- **Mercado Pago** - Ideal para LATAM
- **Lemonsqueezy** - Alternativa simple a Stripe

### Envío por WhatsApp

- **Link directo de WhatsApp** - Más simple para MVP
- **Twilio API for WhatsApp** - Más profesional
- **WhatsApp Business API** - Oficial pero complejo/caro

### Firma Digital

- **React Signature Canvas** - Para firmar con dedo/mouse
- **Docuseal** - Open source, más robusto
- Almacenar: imagen PNG + metadata (fecha, IP, geolocalización)

### Hosting/Deploy

- **Vercel** - Ideal para Next.js (recomendado)
- **Railway** o **Render** - Para PostgreSQL
- **Supabase** - Todo en uno (DB + Auth + Storage)

---

## 📁 Arquitectura del Proyecto

```
mi-app-recibos/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── recibos/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── nuevo-recibo/
│   │   │   └── page.tsx
│   │   ├── estadisticas/
│   │   │   └── page.tsx
│   │   └── configuracion/
│   │       └── page.tsx
│   ├── api/
│   │   ├── recibos/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── auth/
│   │   │   └── [...nextauth]/route.ts
│   │   ├── pagos/
│   │   │   └── webhook/route.ts
│   │   └── pdf/
│   │       └── generate/route.ts
│   └── (landing)/
│       ├── page.tsx
│       ├── pricing/
│       │   └── page.tsx
│       └── features/
│           └── page.tsx
├── components/
│   ├── ui/
│   ├── recibos/
│   ├── forms/
│   └── layout/
├── lib/
│   ├── db.ts (Prisma client)
│   ├── pdf.ts (generación PDFs)
│   ├── whatsapp.ts (envío por WhatsApp)
│   ├── auth.ts (configuración auth)
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── public/
│   ├── images/
│   └── templates/
└── styles/
    └── globals.css
```

---

## 🗄️ Modelo de Datos (Prisma Schema)

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id                String          @id @default(cuid())
  email             String          @unique
  name              String?
  password          String
  plan              Plan            @default(FREE)
  stripeCustomerId  String?         @unique
  recibos           Recibo[]
  plantillas        Plantilla[]
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
}

model Recibo {
  id            String          @id @default(cuid())
  numero        String          @unique
  fecha         DateTime        @default(now())
  emisor        User            @relation(fields: [emisorId], references: [id])
  emisorId      String
  receptorNombre    String
  receptorEmail     String?
  receptorTelefono  String?
  concepto      String
  descripcion   String?
  monto         Float
  moneda        String          @default("ARS")
  estado        EstadoRecibo    @default(PENDIENTE)
  firmado       Boolean         @default(false)
  firmaUrl      String?
  firmaFecha    DateTime?
  pdfUrl        String?
  categoria     String?
  fotosUrls     String[]
  whatsappLink  String?
  notas         String?
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt

  @@index([emisorId])
  @@index([estado])
  @@index([categoria])
  @@index([fecha])
}

model Plantilla {
  id            String          @id @default(cuid())
  nombre        String
  categoria     String
  contenido     Json
  user          User            @relation(fields: [userId], references: [id])
  userId        String
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt

  @@index([userId])
}

model Subscription {
  id                String          @id @default(cuid())
  userId            String          @unique
  stripeSubscriptionId String       @unique
  plan              Plan
  status            String
  currentPeriodEnd  DateTime
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
}

enum Plan {
  FREE
  BASIC
  PREMIUM
}

enum EstadoRecibo {
  PENDIENTE
  ACEPTADO
  RECHAZADO
  VENCIDO
}
```

---

## 🚀 Fases de Desarrollo

### **Fase 1: MVP (2-4 semanas)**

**Objetivo:** Producto mínimo viable funcional

1. ✅ Setup Next.js + Tailwind + Prisma + PostgreSQL
2. ✅ Sistema de autenticación básico (registro/login)
3. ✅ Formulario para crear recibo simple
4. ✅ Generación de PDF básico
5. ✅ Lista de recibos del usuario
6. ✅ Envío por link de WhatsApp (sin API, solo deep link)
7. ✅ Vista de detalle de recibo

**Entregables:**

- Aplicación funcional básica
- Usuario puede crear, ver y enviar recibos
- Deploy en Vercel

---

### **Fase 2: Funcionalidad Core (2-3 semanas)**

**Objetivo:** Features esenciales

8. ✅ Sistema de firma digital con React Signature Canvas
9. ✅ Confirmación de recibos por parte del receptor
10. ✅ Filtros y búsqueda avanzada
11. ✅ Sistema de categorías/rubros
12. ✅ Landing page profesional con Tailwind
13. ✅ Exportación a PDF mejorada (con firma)
14. ✅ Dashboard con estadísticas básicas

**Entregables:**

- Sistema de firmas funcionando
- Landing page atractiva
- Filtros y organización de recibos

---

### **Fase 3: Monetización (1-2 semanas)**

**Objetivo:** Sistema de pagos y planes

15. ✅ Integración con Stripe/Mercado Pago
16. ✅ Sistema de planes (free/basic/premium)
17. ✅ Control de límites por plan
18. ✅ Página de pricing
19. ✅ Webhooks para gestionar suscripciones
20. ✅ Panel de admin para ver métricas

**Entregables:**

- Sistema de suscripciones funcionando
- Límites por plan aplicados
- Página de pricing

---

### **Fase 4: Features Avanzadas (Opcional)**

**Objetivo:** Diferenciadores y escalabilidad

21. ⭐ Plantillas personalizables por industria
22. ⭐ Exportación a Excel/CSV
23. ⭐ Dashboard con gráficos avanzados (Recharts)
24. ⭐ Recordatorios automáticos por email
25. ⭐ Sistema de múltiples usuarios/equipos
26. ⭐ API para integraciones
27. ⭐ App móvil (React Native) o PWA
28. ⭐ Integración con sistemas contables
29. ⭐ Link de pago integrado en recibos

---

## 💻 Ejemplos de Código

### Crear Recibo (API Route)

```typescript
// app/api/recibos/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generatePDF } from "@/lib/pdf";
import { getServerSession } from "next-auth";

export async function POST(request: Request) {
  try {
    const session = await getServerSession();

    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { receptor, concepto, monto, categoria, descripcion } =
      await request.json();

    // Validar límites del plan del usuario
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { recibos: true },
    });

    if (user.plan === "FREE" && user.recibos.length >= 10) {
      return NextResponse.json(
        { error: "Límite de recibos alcanzado. Actualiza tu plan." },
        { status: 403 }
      );
    }

    // Crear recibo en DB
    const recibo = await prisma.recibo.create({
      data: {
        numero: `REC-${Date.now()}`,
        receptorNombre: receptor,
        concepto,
        monto,
        categoria,
        descripcion,
        emisorId: user.id,
      },
    });

    // Generar PDF
    const pdfUrl = await generatePDF(recibo);

    // Actualizar con URL del PDF
    await prisma.recibo.update({
      where: { id: recibo.id },
      data: { pdfUrl },
    });

    return NextResponse.json({
      success: true,
      recibo: {
        ...recibo,
        pdfUrl,
      },
    });
  } catch (error) {
    console.error("Error creando recibo:", error);
    return NextResponse.json(
      { error: "Error al crear recibo" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession();

    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const categoria = searchParams.get("categoria");
    const estado = searchParams.get("estado");

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    const recibos = await prisma.recibo.findMany({
      where: {
        emisorId: user.id,
        ...(categoria && { categoria }),
        ...(estado && { estado }),
      },
      orderBy: {
        fecha: "desc",
      },
    });

    return NextResponse.json({ recibos });
  } catch (error) {
    console.error("Error obteniendo recibos:", error);
    return NextResponse.json(
      { error: "Error al obtener recibos" },
      { status: 500 }
    );
  }
}
```

### Generar PDF

```typescript
// lib/pdf.ts
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";
import { uploadToCloudinary } from "./cloudinary";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
  },
  header: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  section: {
    margin: 10,
    padding: 10,
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
  },
  label: {
    width: 120,
    fontWeight: "bold",
  },
  value: {
    flex: 1,
  },
});

export async function generatePDF(recibo: any) {
  const ReciboDocument = (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text>RECIBO #{recibo.numero}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Fecha:</Text>
            <Text style={styles.value}>
              {new Date(recibo.fecha).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Receptor:</Text>
            <Text style={styles.value}>{recibo.receptorNombre}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Concepto:</Text>
            <Text style={styles.value}>{recibo.concepto}</Text>
          </View>

          {recibo.descripcion && (
            <View style={styles.row}>
              <Text style={styles.label}>Descripción:</Text>
              <Text style={styles.value}>{recibo.descripcion}</Text>
            </View>
          )}

          <View style={styles.row}>
            <Text style={styles.label}>Monto:</Text>
            <Text style={styles.value}>
              ${recibo.monto.toFixed(2)} {recibo.moneda}
            </Text>
          </View>

          {recibo.categoria && (
            <View style={styles.row}>
              <Text style={styles.label}>Categoría:</Text>
              <Text style={styles.value}>{recibo.categoria}</Text>
            </View>
          )}
        </View>

        {recibo.firmaUrl && (
          <View style={styles.section}>
            <Text>Firma del receptor:</Text>
            {/* Aquí iría la imagen de la firma */}
          </View>
        )}
      </Page>
    </Document>
  );

  // Generar PDF
  const blob = await pdf(ReciboDocument).toBlob();

  // Subir a Cloudinary u otro servicio
  const pdfUrl = await uploadToCloudinary(blob, `recibos/${recibo.numero}`);

  return pdfUrl;
}
```

### Enviar por WhatsApp

```typescript
// lib/whatsapp.ts

export function generateWhatsAppLink(
  phoneNumber: string,
  reciboNumero: string,
  pdfUrl: string
): string {
  // Limpiar número de teléfono
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");

  // Mensaje pre-cargado
  const message = encodeURIComponent(
    `Hola! Te envío el recibo #${reciboNumero}. Puedes verlo aquí: ${pdfUrl}\n\nPor favor, confírmame cuando lo recibas.`
  );

  return `https://wa.me/${cleanPhone}?text=${message}`;
}

// Alternativa con Twilio API
export async function sendWhatsAppWithTwilio(
  phoneNumber: string,
  message: string,
  mediaUrl?: string
) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER;

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(
        `${accountSid}:${authToken}`
      ).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      From: `whatsapp:${fromNumber}`,
      To: `whatsapp:${phoneNumber}`,
      Body: message,
      ...(mediaUrl && { MediaUrl: mediaUrl }),
    }),
  });

  return response.json();
}
```

### Componente de Firma Digital

```typescript
// components/recibos/SignaturePad.tsx
"use client";

import { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Button } from "@/components/ui/button";

interface SignaturePadProps {
  onSave: (signatureUrl: string) => void;
}

export default function SignaturePad({ onSave }: SignaturePadProps) {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [isEmpty, setIsEmpty] = useState(true);

  const clear = () => {
    sigCanvas.current?.clear();
    setIsEmpty(true);
  };

  const save = async () => {
    if (sigCanvas.current && !sigCanvas.current.isEmpty()) {
      const dataUrl = sigCanvas.current.toDataURL("image/png");

      // Aquí subirías la firma a tu storage (Cloudinary, S3, etc.)
      const signatureUrl = await uploadSignature(dataUrl);

      onSave(signatureUrl);
    }
  };

  return (
    <div className="border rounded-lg p-4">
      <div className="border-2 border-dashed border-gray-300 rounded mb-4">
        <SignatureCanvas
          ref={sigCanvas}
          canvasProps={{
            className: "w-full h-48 cursor-crosshair",
          }}
          onBegin={() => setIsEmpty(false)}
        />
      </div>

      <div className="flex gap-2">
        <Button onClick={clear} variant="outline">
          Limpiar
        </Button>
        <Button onClick={save} disabled={isEmpty}>
          Guardar Firma
        </Button>
      </div>
    </div>
  );
}

async function uploadSignature(dataUrl: string): Promise<string> {
  // Convertir base64 a blob
  const blob = await fetch(dataUrl).then((r) => r.blob());

  // Crear FormData
  const formData = new FormData();
  formData.append("file", blob, "firma.png");

  // Subir a tu API
  const response = await fetch("/api/upload/signature", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  return data.url;
}
```

---

## 💰 Análisis de Presupuesto

### Horas de Desarrollo Estimadas

| Tarea                         | Horas            |
| ----------------------------- | ---------------- |
| Setup inicial + arquitectura  | 8-10             |
| Sistema de autenticación      | 6-8              |
| CRUD de recibos + formularios | 12-15            |
| Generación de PDFs            | 8-10             |
| Sistema de firma digital      | 6-8              |
| Integración WhatsApp          | 4-6              |
| Filtros y búsqueda            | 6-8              |
| Dashboard/listados            | 8-10             |
| Landing page profesional      | 10-15            |
| Integración pasarela de pago  | 8-12             |
| Sistema de planes             | 6-8              |
| Testing y ajustes             | 10-15            |
| Deploy y configuración        | 4-6              |
| **TOTAL**                     | **96-131 horas** |

### Tarifas de Mercado

- **Desarrollador Junior:** $15-30 USD/hora
- **Desarrollador Semi-Senior:** $30-50 USD/hora
- **Desarrollador Senior:** $50-100+ USD/hora
- **Freelancer LATAM (competitivo):** $20-40 USD/hora

### Precios Realistas del Proyecto

#### Proyecto Completo

- **MVP Básico (core features):** $2,000 - $4,000 USD
- **Proyecto Completo:** $5,000 - $10,000 USD
- **Con landing profesional + diseño custom:** $8,000 - $15,000 USD

#### Por Fases

**Fase 1 - MVP:** $1,500 - $2,500

- Crear recibo
- Generar PDF
- Firmar
- Listar recibos básicos

**Fase 2 - Features:** $1,500 - $2,000

- Filtros avanzados
- Categorías
- Búsqueda
- Estadísticas básicas

**Fase 3 - Monetización:** $1,000 - $1,500

- Pasarela de pago
- Sistema de planes
- Control de límites

**Landing Page:** $800 - $1,500 (separado)

---

## 🔄 Alternativa: Desarrollo con n8n (Low-Code)

### ¿Qué es n8n?

n8n es una plataforma de automatización workflow que permite crear lógica de negocio visualmente, reduciendo costos y tiempo de desarrollo.

### Stack Híbrido con n8n

- **n8n** - Automatizaciones y lógica de negocio
- **Airtable o NocoDB** - Base de datos visual
- **Next.js simple** o **Webflow/Framer** - Frontend
- **Cloudinary** - Almacenar PDFs y firmas
- **Typeform** o formulario custom - Capturar datos

### Flujos en n8n

#### Flujo 1: Crear Recibo

```
Webhook (recibe datos del formulario)
  ↓
Generar número de recibo único
  ↓
Crear registro en Airtable/NocoDB
  ↓
Generar PDF (HTML to PDF / Puppeteer)
  ↓
Subir PDF a Cloudinary
  ↓
Enviar link por WhatsApp (Twilio/API)
  ↓
Retornar link del recibo
```

#### Flujo 2: Firmar Recibo

```
Webhook (recibe firma + ID recibo)
  ↓
Subir firma a Cloudinary
  ↓
Actualizar registro en Airtable (estado = "firmado")
  ↓
Regenerar PDF con firma incluida
  ↓
Enviar confirmación por email/WhatsApp
```

#### Flujo 3: Recordatorios Automáticos

```
Schedule Trigger (diario a las 9am)
  ↓
Buscar recibos pendientes > 7 días
  ↓
Loop por cada recibo
  ↓
Enviar recordatorio por WhatsApp
```

#### Flujo 4: Sistema de Suscripciones

```
Webhook (Stripe/MercadoPago)
  ↓
Identificar evento (pago/cancelación)
  ↓
Actualizar plan del usuario en Airtable
  ↓
Enviar email de confirmación
```

### Estructura de Datos en Airtable/NocoDB

#### Tabla: Usuarios

- ID
- Email
- Nombre
- Plan (Free/Basic/Premium)
- Límite de recibos
- Fecha de suscripción
- Stripe Customer ID

#### Tabla: Recibos

- ID
- Número de recibo
- Usuario (link a Usuarios)
- Receptor (nombre)
- Concepto
- Monto
- Fecha
- Estado (Pendiente/Firmado/Rechazado)
- Categoría
- PDF URL
- Firma URL
- Link de WhatsApp
- Fecha de creación

### Opciones de Frontend con n8n

#### Opción A: Sin código profesional

- **Softr** o **Stacker** conectado a Airtable
- Interface automática para ver/crear recibos
- Solo configuración, cero código
- **Costo:** $29-49/mes

#### Opción B: Frontend minimalista

- Landing en **Framer** o **Webflow**
- Formulario que hace POST a webhook de n8n
- Página de "Mis Recibos" consumiendo API de Airtable
- **Costo:** $12-25/mes

#### Opción C: Next.js básico (lo más profesional)

```typescript
// Crear recibo - hace POST a n8n
const crearRecibo = async (datos) => {
  const response = await fetch("https://tu-n8n.app/webhook/crear-recibo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return response.json();
};

// Listar recibos - lee de Airtable API
const listarRecibos = async (userId) => {
  const response = await fetch(
    `https://api.airtable.com/v0/${baseId}/Recibos?filterByFormula={Usuario}='${userId}'`,
    {
      headers: { Authorization: `Bearer ${apiKey}` },
    }
  );
  return response.json();
};
```

### Generación de PDF en n8n

#### Opción 1: API Externa

```
Usar servicios como:
- PDFMonkey
- DocRaptor
- Cloudinary PDF generator
```

#### Opción 2: Código Custom (Puppeteer)

```javascript
// En nodo "Code" de n8n
const puppeteer = require("puppeteer");

const html = `
  <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        .header { text-align: center; font-size: 24px; margin-bottom: 30px; }
        .info { margin: 10px 0; }
        .label { font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">RECIBO #${items[0].json.numero}</div>
      <div class="info">
        <span class="label">Fecha:</span> ${items[0].json.fecha}
      </div>
      <div class="info">
        <span class="label">Receptor:</span> ${items[0].json.receptor}
      </div>
      <div class="info">
        <span class="label">Concepto:</span> ${items[0].json.concepto}
      </div>
      <div class="info">
        <span class="label">Monto:</span> $${items[0].json.monto}
      </div>
    </body>
  </html>
`;

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setContent(html);
const pdf = await page.pdf({ format: "A4" });
await browser.close();

return [{ json: { pdf: pdf.toString("base64") } }];
```

### Integración WhatsApp con n8n

#### Opción Simple (Link Directo)

```javascript
// Generar link de WhatsApp
const phoneNumber = items[0].json.telefono;
const reciboUrl = items[0].json.pdfUrl;
const mensaje = `Hola! Te envío tu recibo: ${reciboUrl}`;

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  mensaje
)}`;

return [{ json: { whatsappLink } }];
```

#### Opción con Twilio API

```
Nodo HTTP Request configurado:
- Method: POST
- URL: https://api.twilio.com/2010-04-01/Accounts/{AccountSid}/Messages.json
- Authentication: Basic Auth
- Body:
  From: whatsapp:+14155238886
  To: whatsapp:+549XXXXXXXXX
  Body: Mensaje del recibo
  MediaUrl: URL del PDF
```

### Ventajas de n8n

✅ Mucho más barato que desarrollo full custom
✅ Visual - puedes ver los flujos claramente
✅ Fácil de modificar y escalar
✅ Self-hosted (gratis) o cloud ($20/mes)
✅ 400+ integraciones nativas
✅ No requiere equipo de desarrollo grande

### Desventajas de n8n

❌ Menos flexible que código puro
❌ UI limitada (necesitas frontend aparte)
❌ Puede ser lento con mucho volumen
❌ Debugging más complicado
❌ Dependencia de servicios externos

### Presupuesto con n8n

#### Desarrollo

- Setup n8n + flujos principales: **$400-600**
- Frontend básico (Next.js o Softr): **$300-500**
- Integración Stripe + WhatsApp: **$200-300**
- Landing page (Framer/Webflow): **$200-400**

**Total Desarrollo: $1,100 - $1,800**

#### Costos Mensuales

- n8n Cloud: **$20/mes** (o gratis self-hosted)
- Airtable: **Gratis** hasta 1,200 records
- Cloudinary: **Gratis** hasta 25GB
- Softr (si usas): **$29/mes**
- Hosting Next.js (Vercel): **Gratis**

**Total Mensual: $20-49/mes**

### Recomendación para MVP Rápido y Económico

1. **n8n** (self-hosted en Railway - gratis)
2. **NocoDB** (base de datos visual - gratis)
3. **Softr** (frontend automático - $29/mes)
4. **Links de WhatsApp** (sin API - gratis)

**Costo total:** $600-900 de desarrollo + $29/mes operación

---

## 🎯 Estrategia de MVP Recomendada

### Para Arrancar con Presupuesto Limitado

#### Fase Inicial Ultra-Mínima ($500-800)

**Entregables:**

- Formulario web simple para crear recibos
- Generación de PDF básico
- Sistema de login simple
- Guardado en base de datos
- Lista de recibos con filtro por fecha
- Envío por WhatsApp (link directo)

**Stack:**

- Next.js + Supabase (gratis)
- React-pdf para PDFs
- Vercel para hosting (gratis)

#### Fase 2: Validación ($400-600)

**Una vez validado con usuarios:**

- Sistema de firma digital
- Estados de recibos (pendiente/aceptado)
- Categorías básicas
- Búsqueda por nombre

#### Fase 3: Monetización ($600-800)

**Cuando tengas tracción:**

- Integración con Stripe
- Sistema de planes
- Landing page profesional
- Reportes básicos

### Alternativa: Sociedad/Partnership

Si realmente creés en el potencial:

- **Inversión inicial:** $300-500
- **Desarrollador invierte tiempo**
- **A cambio de:** 10-20% equity
- **Compartir ganancias futuras**

Ventajas:

- Menor inversión inicial
- Partner técnico comprometido
- Riesgo compartido
- Ambos apuestan al éxito

---

## 📊 Comparativa de Opciones

| Aspecto               | Full Development | n8n + No-Code | Solo No-Code |
| --------------------- | ---------------- | ------------- | ------------ |
| **Costo inicial**     | $4,000-10,000    | $1,100-1,800  | $600-900     |
| **Tiempo desarrollo** | 2-3 meses        | 3-6 semanas   | 2-4 semanas  |
| **Flexibilidad**      | ⭐⭐⭐⭐⭐       | ⭐⭐⭐        | ⭐⭐         |
| **Escalabilidad**     | ⭐⭐⭐⭐⭐       | ⭐⭐⭐⭐      | ⭐⭐         |
| **Mantenimiento**     | Alto             | Medio         | Bajo         |
| **Costo mensual**     | $0-50            | $20-50        | $50-100      |
| **Personalización**   | Total            | Buena         | Limitada     |
| **Curva aprendizaje** | Alta             | Media         | Baja         |

---

## 🚀 Pasos para Empezar

### Si vas con Full Development

1. **Setup del proyecto**

   ```bash
   npx create-next-app@latest recibos-app --typescript --tailwind --app
   cd recibos-app
   npm install prisma @prisma/client next-auth @react-pdf/renderer
   npx prisma init
   ```

2. **Configurar Supabase**

   - Crear cuenta en supabase.com
   - Crear nuevo proyecto
   - Copiar connection string

3. **Configurar Prisma**

   - Editar schema.prisma con modelos
   - `npx prisma migrate dev`
   - `npx prisma generate`

4. **Desarrollar features según fases**

5. **Deploy en Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

### Si vas con n8n

1. **Setup n8n**

   ```bash
   # Opción 1: Local con Docker
   docker run -it --rm --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n

   # Opción 2: Railway (gratis)
   # Deployar desde template de Railway
   ```

2. **Configurar Airtable/NocoDB**

   - Crear cuenta
   - Crear base con tablas necesarias
   - Obtener API key

3. **Crear flujos en n8n**

   - Workflow para crear recibo
   - Workflow para firma
   - Workflow para recordatorios

4. **Setup frontend**

   - Softr conectado a Airtable
   - O Next.js simple con webhooks

5. **Integrar servicios**
   - Cloudinary para PDFs
   - Stripe para pagos
   - Twilio para WhatsApp (opcional)

---

## 🎨 Diseño y UX

### Principios Clave

- **Simplicidad:** Crear recibo en < 1 minuto
- **Claridad:** Información visible y organizada
- **Accesibilidad:** Funciona en mobile y desktop
- **Velocidad:** Respuestas rápidas, sin esperas

### Páginas Principales

1. **Landing Page**

   - Hero con propuesta de valor clara
   - Features principales
   - Pricing
   - CTA fuerte
   - Testimonios (cuando tengas)

2. **Dashboard**

   - Resumen de recibos (total, pendientes, aceptados)
   - Últimos recibos creados
   - Gráfico simple de estadísticas
   - Botón prominente "Crear Recibo"

3. **Crear Recibo**

   - Formulario simple de un paso
   - Preview en tiempo real
   - Opción de usar plantilla
   - Guardar como borrador

4. **Lista de Recibos**

   - Filtros en sidebar
   - Búsqueda
   - Vista de tabla/cards
   - Acciones rápidas (ver, enviar, descargar)

5. **Detalle de Recibo**
   - Información completa
   - Estado visual
   - Firma (si la hay)
   - PDF embebido o download
   - Historial de acciones

---

## 🔐 Consideraciones de Seguridad

- ✅ HTTPS obligatorio
- ✅ Encriptación de datos sensibles
- ✅ Autenticación robusta (2FA opcional)
- ✅ Rate limiting en APIs
- ✅ Validación de inputs
- ✅ Backup automático diario
- ✅ Logs de auditoría
- ✅ GDPR compliance (si aplica)
- ✅ Firma digital con timestamp

---

## 📈 Métricas Importantes

### Para Seguimiento

- Usuarios registrados
- Recibos creados por día/mes
- Tasa de conversión (free → paid)
- Churn rate
- NPS (Net Promoter Score)
- Tiempo promedio de creación de recibo
- % de recibos firmados

### Para Optimización

- Puntos de abandono en funnel
- Features más usadas
- Categorías más populares
- Dispositivos más usados

---

## 🎓 Recursos y Documentación

### Oficial

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [n8n Documentation](https://docs.n8n.io)

### Tutoriales Recomendados

- Next.js 14 App Router Tutorial
- Prisma + PostgreSQL Setup
- Stripe Subscriptions Guide
- React PDF Tutorial

---

## 🤝 Próximos Pasos

### Decisiones a Tomar

1. **Stack tecnológico:** ¿Full development o n8n?
2. **Presupuesto final:** ¿Cuánto puedes invertir realmente?
3. **Modelo de trabajo:** ¿Contratación directa o sociedad?
4. **Scope inicial:** ¿MVP mínimo o más features?
5. **Timeline:** ¿Cuándo necesitas lanzar?

### Plan de Acción Sugerido

**Semana 1:**

- ✅ Decidir stack y presupuesto
- ✅ Definir scope exacto del MVP
- ✅ Firmar acuerdo/contrato
- ✅ Setup inicial del proyecto

**Semanas 2-4:**

- Desarrollo del MVP core
- Testing continuo
- Ajustes de UX

**Semana 5:**

- Testing final
- Deploy a producción
- Onboarding de primeros usuarios beta

**Semana 6+:**

- Recolectar feedback
- Iterar y mejorar
- Planear siguiente fase

---

## 💬 Contacto y Consultas

Para cualquier duda o consulta sobre este proyecto:

- Definir alcance exacto
- Ajustar presupuesto
- Discutir alternativas
- Revisar timeline

---

## 📝 Notas Finales

Este proyecto tiene **gran potencial** especialmente en mercados LATAM donde los recibos informales son muy comunes. La clave del éxito estará en:

1. **Simplicidad extrema** en la UX
2. **Velocidad** de creación de recibos (< 1 minuto)
3. **Confiabilidad** del sistema
4. **Buen pricing** que capture valor sin ahuyentar usuarios
5. **Marketing enfocado** en el público objetivo correcto

**Recomendación final:** Arrancar con un MVP pequeño pero funcional, validar con usuarios reales, e iterar rápido basándose en feedback concreto.

---

**Versión:** 1.0  
**Última actualización:** Noviembre 2025  
**Autor:** Análisis técnico y comercial completo
