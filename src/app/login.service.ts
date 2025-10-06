import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  mostrarMenu = new Subject<boolean>;

  constructor() { }

  login(usuario: String, senha: String):void {
    if(usuario == "Daniel" && senha == "6666"){
      localStorage.setItem("token", "poggers.net22");
      this.mostrarMenu.next(false);
    }else{
      this.mostrarMenu.next(true);
    }
  }

  setMostrarMenu(valor: boolean){
    this.mostrarMenu.next(valor);
  }

  getMostraMenu(){
    return this.mostrarMenu.asObservable();
  }
  
}
