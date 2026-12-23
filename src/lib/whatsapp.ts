/**
 * Builds a WhatsApp click-to-chat URL using only values from site.ts.
 * If the owner has not replaced [WHATSAPP_NUMBER] yet, returns a safe
 * placeholder wa.me link format so it is easy to spot during testing.
 */
export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);

  if (!digits) {
    return `https://wa.me/91[WHATSAPP_NUMBER]?text=${encodedText}`;
  }

  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodedText}`;
}
