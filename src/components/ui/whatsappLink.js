// WhatsApp link that opens the chat with a message already written.
// Returns '' when the business has no WhatsApp, so callers can hide the button.
export function whatsappLink(base, message) {
  if (!base) return ''
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
