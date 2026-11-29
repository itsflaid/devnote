// Tanpa I dan O supaya tidak tertukar dengan 1 dan 0.
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ"
// Byte di atas batas ini dibuang agar peluang tiap huruf sama.
const LIMIT = 256 - (256 % CHARS.length)

export function randomCode(length: number) {
  let code = ""
  const byte = new Uint8Array(1)

  while (code.length < length) {
    crypto.getRandomValues(byte)
    if (byte[0] < LIMIT) code += CHARS[byte[0] % CHARS.length]
  }

  return code
}
