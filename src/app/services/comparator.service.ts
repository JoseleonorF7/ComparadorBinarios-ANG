import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComparatorService {


 // private apiUrl = 'http://localhost:8080/api/compare';
  private apiUrl = 'https://comparadorbinarios-1.onrender.com/api/compare';

  constructor(private http: HttpClient) { }


  compareBinaries(binaryA: string, binaryB: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { binaryA, binaryB });
  }
}
