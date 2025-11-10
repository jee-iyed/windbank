import { Component, OnInit } from '@angular/core';
import { Compte } from 'src/app/core/models/compte.model';
import { CompteService } from 'src/app/core/services/compte.service';

@Component({
  selector: 'app-list-comptes',
  templateUrl: './list-comptes.component.html',
  styleUrls: ['./list-comptes.component.scss']
})
export class ListComptesComponent implements OnInit {  // implements OnInit ici
  comptes: Compte[] = [];
  type: string = 'CC';  // valeur par défaut

  constructor(private compteService: CompteService) {}

  ngOnInit(): void {
    this.getComptes(this.type);  // appel ici au démarrage du composant
  }

  onSelectTypeCompte($event: any): void {
    if($event.target.value.length > 0) {
      this.getComptes($event.target.value);
    }
  }

 getComptes(type: string) {
  this.type = type;
  this.compteService.getComptes(this.type).subscribe({
    next: (comptes: Compte[]) => {
      console.log('Comptes reçus:', comptes);
      // test : afficher les noms des clients
      comptes.forEach(c => {
  console.log(c.clientNom); // ✅ clientNom existe
});

      this.comptes = [...comptes];
    },
    error: (err: any) => console.error('Erreur getComptes:', err),
    complete: () => {}
  });
}





  onSuspendCompte(numCompte: string) {
    this.compteService.suspendCompte(numCompte).subscribe({
      next: (data: boolean) => {
        this.getComptes(this.type);
      },
      error: (err: any) => { console.error(err); },
      complete: () => {}
    });
  }

  onActiveCompte(numCompte: string) {
    this.compteService.activeCompte(numCompte).subscribe({
      next: (data: boolean) => {
        this.getComptes(this.type);
      },
      error: (err: any) => { console.error(err); },
      complete: () => {}
    });
  }
}
