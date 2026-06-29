export interface FacturaDetalle {
  id?: number;
  producto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal?: number;
}

export interface Factura {
  id?: number;
  numeroFactura: string;
  fechaEmision?: Date;
  clienteNombre: string;
  clienteIdentificacion: string;
  clienteDireccion: string;
  subtotal?: number;
  iva?: number;
  total?: number;
  detalles: FacturaDetalle[];
}