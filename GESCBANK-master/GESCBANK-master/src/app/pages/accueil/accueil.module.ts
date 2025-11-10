import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccueilComponent } from './accueil.component';
import { AccueilRoutingModule } from './accueil-routing.module'; // Ajoutez cette ligne

@NgModule({
  declarations: [
    AccueilComponent
  ],
  imports: [
    CommonModule,
    AccueilRoutingModule // Ajoutez cette ligne
  ]
})
export class AccueilModule { }