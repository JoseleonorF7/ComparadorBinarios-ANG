import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ComparatorComponent } from './componets/comparator/comparator.component';// Asegúrate de que la ruta sea correcta

const routes: Routes = [
  { path: '', component: ComparatorComponent } // Establece el componente que se mostrará en la ruta raíz
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
