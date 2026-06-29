import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { FacturaService } from '../../services/factura';
import { Factura as FacturaModel } from '../../models/factura';

interface DetalleFactura {
  producto: string;
  cantidad: number;
  precioUnitario: number;
}

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './factura.html',
  styleUrl: './factura.css'
})
export class Factura {

  @ViewChild('facturaPdf') facturaPdf!: ElementRef;

  numeroFactura = 'FAC-001';
  fecha = new Date();

  clienteNombre = '';
  clienteIdentificacion = '';
  clienteDireccion = '';

  detalles: DetalleFactura[] = [
    {
      producto: '',
      cantidad: 1,
      precioUnitario: 0
    }
  ];

  constructor(private facturaService: FacturaService) {}

  agregarDetalle(): void {
    this.detalles.push({
      producto: '',
      cantidad: 1,
      precioUnitario: 0
    });
  }

  eliminarDetalle(index: number): void {
    this.detalles.splice(index, 1);
  }

  subtotalDetalle(item: DetalleFactura): number {
    return item.cantidad * item.precioUnitario;
  }

  subtotal(): number {
    return this.detalles.reduce(
      (total, item) => total + this.subtotalDetalle(item),
      0
    );
  }

  iva(): number {
    return this.subtotal() * 0.15;
  }

  total(): number {
    return this.subtotal() + this.iva();
  }

  guardarFactura(): void {
    const factura: FacturaModel = {
      numeroFactura: this.numeroFactura,
      clienteNombre: this.clienteNombre,
      clienteIdentificacion: this.clienteIdentificacion,
      clienteDireccion: this.clienteDireccion,
      detalles: this.detalles.map(item => ({
        producto: item.producto,
        cantidad: item.cantidad,
        precioUnitario: item.precioUnitario
      }))
    };

    this.facturaService.guardarFactura(factura).subscribe({
      next: () => {
        alert('Factura guardada correctamente');
      },
      error: error => {
        console.error('Error completo:', error);
        alert(JSON.stringify(error.error ?? error.message ?? error));
      }
    });
  }

  generarPdf(): void {
    const elemento = this.facturaPdf.nativeElement;

    html2canvas(elemento, {
      scale: 2
    }).then(canvas => {
      const imagen = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');

      const anchoPdf = 210;
      const margen = 10;
      const anchoImagen = anchoPdf - margen * 2;
      const altoImagen = (canvas.height * anchoImagen) / canvas.width;

      pdf.addImage(imagen, 'PNG', margen, margen, anchoImagen, altoImagen);
      pdf.save(`factura-${this.numeroFactura}.pdf`);
    });
  }
}