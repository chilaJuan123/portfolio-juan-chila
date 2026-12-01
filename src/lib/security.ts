interface RateLimitEntry {
    count: number;
    resetAt: number;
  }
  
  const ipStore = new Map<string, RateLimitEntry>();
  
  /**
   * Limita las peticiones por IP (por defecto: máx 3 mensajes cada 10 minutos).
   */
  export function checkRateLimit(
    ip: string,
    limit = 3,
    windowMs = 10 * 60 * 1000
  ): { allowed: boolean; retryAfterSeconds: number } {
    const now = Date.now();
    const record = ipStore.get(ip);
  
    if (!record || now > record.resetAt) {
      ipStore.set(ip, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSeconds: 0 };
    }
  
    if (record.count >= limit) {
      const retryAfterSeconds = Math.ceil((record.resetAt - now) / 1000);
      return { allowed: false, retryAfterSeconds };
    }
  
    record.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  }
  
  /**
   * Elimina etiquetas HTML básicas para prevenir XSS almacenado o reflejado en logs/correos.
   */
  export function sanitizeText(input: string): string {
    return input.replace(/[<>]/g, "").trim();
  }