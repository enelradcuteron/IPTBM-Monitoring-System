export function generateTrackingCode() {
  const year = new Date().getFullYear();
  const sequence = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  return `IPTM-${year}-${sequence}`;
}

export function formatTrackingCode(code) {
  return code.toUpperCase();
}

export function validateTrackingCode(code) {
  const pattern = /^IPTM-\d{4}-\d{6}$/;
  return pattern.test(code);
}
