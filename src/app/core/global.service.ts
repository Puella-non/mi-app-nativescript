import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  msg = 'Hola desde GlobalService';
  constructor() {}
}
