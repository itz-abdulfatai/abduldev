import type { ContainerProps } from "../../types";

const Container = ({ children, className = "" }: ContainerProps) => (
  <div className={`max-w-7xl mx-auto relative z-10 ${className}`}>
    {children}
  </div>
);

export default Container;
