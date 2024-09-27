import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComparatorService {


  private apiUrl = 'http://localhost:8080/api/compare';
  private apiUrl2= 'https://comparadorbinarios128bits.onrender.com/api/compare';



  constructor(private http: HttpClient) { }

  compareBinaries(payload: { binaryA: string, binaryB: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl2, payload); // Enviando el objeto directamente
  }
  
}
