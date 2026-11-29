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
  onClick?: MouseEventHandler<HTMLButtonElement>;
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

export interface CalendarConfig {
  provider: "calendly" | "cal.com" | "custom";
  url: string;
}

export interface UserSession {
  name: string;
  email: string;
  companyUrl: string;
  auditStatus: "pending" | "processing" | "completed";
}

export interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  status: "completed" | "current" | "upcoming" | "processing";
  icon?: React.ElementType;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

// -- Case Study Data Types --
export interface CaseStudyMetric {
  label: string;
  value: string;
  trend: "up" | "down";
  percentage: string;
}

export interface ExecutionStep {
  title: string;
  description: string;
  iconName: "database" | "target" | "mail" | "search"; // Limits icon choices for simplicity
}

export interface CaseStudyData {
  id: string;
  clientName: string;
  industry: string;
  heroImage: string; // URL
  color: string; // Client brand accent color
  title: string;
  summary: string;
  metrics: CaseStudyMetric[];
  challenge: string;
  solution: string;
  executionSteps: ExecutionStep[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}