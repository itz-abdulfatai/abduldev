import type {
  ReactNode,
  ChangeEvent,
  MouseEventHandler,
  ElementType,
} from "react";

export interface AuditFormData {
  url: string;
  revenue: string;
  challenge: string;
  name: string;
  email: string;
}

export interface InputFieldProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  icon: ElementType;
}

export interface RadioCardProps {
  selected: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
  label: string;
  subLabel?: string;
}

export interface SectionProps {
  children: ReactNode;
  className?: string;
}

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export interface TestimonialCardProps {
  quote: string;
  result: string;
  author: string;
}
