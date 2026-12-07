export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// DDDs brasileiros existentes (Anatel).
const VALID_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69,
  71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

// Telefone BR: 10 ou 11 dígitos, DDD válido; com 11 dígitos (celular) começa com 9.
export function isValidPhone(value: string): boolean {
  if (value.length > 20) return false;
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 10 && digits.length !== 11) return false;
  if (!VALID_DDDS.has(Number(digits.slice(0, 2)))) return false;
  if (digits.length === 11 && digits[2] !== "9") return false;
  return true;
}

// Extrai os dígitos nacionais; remove o DDI 55 quando colado ("+55 61 99999-9999").
function nationalDigits(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  return digits.slice(0, 11);
}

// Formata dígitos digitados como "(11) 99999-9999" — o prefixo "+55" é
// exibido separadamente pelo componente, fora deste campo.
export function formatPhone(value: string): string {
  const digits = nationalDigits(value);

  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
