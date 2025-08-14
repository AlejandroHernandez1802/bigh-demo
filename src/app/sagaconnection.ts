import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class Sagaconnection {

  constructor(){}

  private http = inject(HttpClient);  
  private apiUrl =  environment.apiUrl + '/WeatherForecast';

  getSession(id: string) {
    return this.http.get('/api/auth/session', { params: { id }, withCredentials: true });
  }

  getMenu() {
    return this.http.get('/api/auth/menu', { withCredentials: true });
  }
}
