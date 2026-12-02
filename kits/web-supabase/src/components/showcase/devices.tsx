import type { ReactNode } from "react";
import "./showcase.css";

// Maquetas genéricas, sin marcas. La pantalla es HTML real: nítida y animable.
// `label` describe en una frase lo que se ve (accesibilidad).
export function DevicePhone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="device-phone" role="img" aria-label={label}>
      <div className="device-screen">{children}</div>
    </div>
  );
}

export function DeviceLaptop({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="device-laptop" role="img" aria-label={label}>
      <div className="device-laptop-lid">
        <div className="device-screen">{children}</div>
      </div>
      <div className="device-laptop-base" />
    </div>
  );
}
