interface TerminalInputProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
}

export function TerminalInput({ value, onChange, placeholder }: TerminalInputProps) {
  return (
    <input
      className="terminal-input"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
    />
  )
}
