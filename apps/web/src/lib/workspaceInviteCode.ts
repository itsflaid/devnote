import { randomCode } from "@/lib/randomCode"

const INVITE_CODE_LENGTH = 9

export function generateWorkspaceInviteCode() {
  return randomCode(INVITE_CODE_LENGTH)
}

export function formatWorkspaceInviteCode(code: string) {
  const normalized = code.trim().toUpperCase()

  if (!/^[A-Z0-9]{9}$/.test(normalized)) {
    return normalized
  }

  return `${normalized.slice(0, 3)}-${normalized.slice(3, 6)}-${normalized.slice(6)}`
}

export function normalizeWorkspaceInviteCode(code: unknown) {
  const normalized = String(code ?? "").trim().toUpperCase()
  const withoutSeparators = normalized.replace(/-/g, "")

  return /^[A-Z0-9]{9}$/.test(withoutSeparators)
    ? withoutSeparators
    : normalized
}
