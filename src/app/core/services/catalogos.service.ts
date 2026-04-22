import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CatalogosService {
  private categoriasUrl = `${environment.apiUrl}/categorias`;
  private proveedoresUrl = `${environment.apiUrl}/proveedores`;

  constructor(private http: HttpClient) {}

  obtenerCategorias(): Observable<any[]> {
    return this.http.get<any[]>(this.categoriasUrl);
  }

  obtenerProveedores(): Observable<any[]> {
    return this.http.get<any[]>(this.proveedoresUrl);
  }
}
