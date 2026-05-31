export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div className={`rounded-2xl bg-surface-container-lowest border border-outline-variant p-5 ${className ?? ''}`} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`text-sm text-on-surface-variant ${className ?? ''}`} {...props}>{children}</div>
}
