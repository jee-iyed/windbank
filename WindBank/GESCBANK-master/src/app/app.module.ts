import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http'; // si tu fais des appels HTTP
import { AppComponent } from './app.component'; // ✅ chemin correct vers ton composant principal
import { AppRoutingModule } from './app-routing.module';
import { ComptesComponent } from './pages/comptes/comptes/comptes.component';

@NgModule({
  declarations: [
    AppComponent,
     // ajoute-le ici
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    RouterModule,
    HttpClientModule  // <== ajoute cette ligne
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
