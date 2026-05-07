interface TerminalBadgeProps {
  label: string
}

export function TerminalBadge({ label }: TerminalBadgeProps) {
  return <span className="badge">{label}</span>
}
