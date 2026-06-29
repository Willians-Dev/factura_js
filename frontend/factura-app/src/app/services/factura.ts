import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Factura } from '../models/factura';

@Injectable({
  providedIn: 'root'
})
export class FacturaService {

  private http = inject(HttpClient);

  private api = 'http://localhost:5236/api/Facturas';

  obtenerFacturas(): Observable<Factura[]> {
    return this.http.get<Factura[]>(this.api);
  }

  obtenerFactura(id: number): Observable<Factura> {
    return this.http.get<Factura>(`${this.api}/${id}`);
  }

  guardarFactura(factura: Factura): Observable<any> {
    return this.http.post<any>(this.api, factura);
  }
}