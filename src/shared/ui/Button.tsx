import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import styles from './Button.module.scss'

interface Variant {
  variant: 'primary' | 'secondary'
}

type ButtonProps = Variant & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>
type ButtonLinkProps = Variant & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>

export function Button({ variant, type = 'button', ...props }: ButtonProps) {
  return <button {...props} type={type} className={styles[variant]} />
}

export function ButtonLink({ variant, ...props }: ButtonLinkProps) {
  return <a {...props} className={styles[variant]} />
}
