import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { timeout, catchError } from 'rxjs/operators'

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private UrlApiUsuarios = 'https://jsonplaceholder.typicode.com/users';

  constructor(
    private http: HttpClient
  ) { }

  /* Api que realiza el consumo de la Url definida */
  public getInfo(): Observable<any> {
    return this.http.get<any>(this.UrlApiUsuarios).pipe(
      timeout(8000), // ⏱️ evita quedar colgado
      catchError(this.handleError)
      );
  }


  /** Manejo de errore conrolador por si la api se logra consumir */
  private handleError(error: HttpErrorResponse) {
    let message = 'Error desconocido al consumir el servicio.';

    if (error.error instanceof ErrorEvent) {
      message = 'Error de red. Verifica tu conexión.';
    } else {
      switch (error.status) {
        case 0:
          message = 'No se pudo conectar con el servidor.';
          break;
        case 404:
          message = 'Servicio no encontrado (404).';
          break;
        case 500:
          message = 'Error interno del servidor (500).';
          break;
        default:
          message = `Error ${error.status}: ${error.message}`;
      }
    }

    console.error('API Error:', message);
    return throwError(() => new Error(message));
  }
}
