// src/components/Reveal.jsx
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Reveal({ children, as: Tag = 'div', className = '', delay, ...rest }) {
  useScrollReveal()
  return (
    <Tag
      className={`reveal ${className}`.trim()}
      data-delay={delay}
      {...rest}
    >
      {children}
    </Tag>
  )
}