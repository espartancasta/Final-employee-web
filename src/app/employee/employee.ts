export interface Employee {
  id: number;
  name: string;
  email: string;
  salary: number;
  position?: string;     // opcional, por si quieres agregar el puesto
  department?: string;   // opcional, útil para filtros o agrupaciones
  active?: boolean;      // para indicar si el empleado está activo
}
