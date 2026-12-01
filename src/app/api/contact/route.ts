import { NextRequest, NextResponse } from "next/server";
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
      // Respondemos 200 OK para no alertar al bot, pero descartamos el envío
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 4. Sanitización de datos
    const cleanPayload = {
      name: sanitizeText(parsed.data.name),
      email: sanitizeText(parsed.data.email),
      message: sanitizeText(parsed.data.message),
      receivedAt: new Date().toISOString(),
    };

    // Aquí puedes integrar Resend (https://resend.com) usando process.env.RESEND_API_KEY
    console.info("[Secure Contact Endpoint] Validated payload:", {
      from: cleanPayload.email,
      name: cleanPayload.name,
      timestamp: cleanPayload.receivedAt,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Mensaje procesado de forma segura.",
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