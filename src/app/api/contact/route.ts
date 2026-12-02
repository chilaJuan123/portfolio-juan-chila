import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validators";
import { checkRateLimit, sanitizeText } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    // 1. Identificar IP del cliente para Rate Limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "unknown-ip";

    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Demasiadas solicitudes. Intenta nuevamente más tarde.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    // 2. Parsear y validar cuerpo JSON con Zod
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Datos inválidos en el formulario.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Verificación silenciosa de Honeypot anti-bots
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 4. Verificar configuración del proveedor de correo
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "Servicio de correo no configurado en el servidor.",
        },
        { status: 500 }
      );
    }

    // 5. Sanitización de datos
    const cleanPayload = {
      name: sanitizeText(parsed.data.name),
      email: sanitizeText(parsed.data.email),
      message: sanitizeText(parsed.data.message),
      receivedAt: new Date().toISOString(),
    };

    // 6. Envío seguro con Resend
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portafolio <onboarding@resend.dev>",
      to: ["chilajuan2003@gmail.com"],
      replyTo: cleanPayload.email,
      subject: `[Portafolio] Nuevo mensaje de ${cleanPayload.name}`,
      text: [
        `Nombre: ${cleanPayload.name}`,
        `Correo: ${cleanPayload.email}`,
        `Fecha: ${cleanPayload.receivedAt}`,
        "",
        "Mensaje:",
        cleanPayload.message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: "No se pudo enviar el mensaje en este momento.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Mensaje enviado correctamente.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Error interno al procesar la solicitud.",
      },
      { status: 500 }
    );
  }
}