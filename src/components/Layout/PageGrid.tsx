import type { PropsWithChildren } from 'react'

export function PageGrid({ children }: PropsWithChildren) {
  return <section className="grid-12">{children}</section>
}
