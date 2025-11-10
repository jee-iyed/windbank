import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Compte } from 'src/app/core/models/compte.model';
import { CompteService } from 'src/app/core/services/compte.service';
import { OperationService } from 'src/app/core/services/operation.service';

@Component({
  selector: 'app-retrait',
  templateUrl: './retrait.component.html',
  styleUrls: ['./retrait.component.scss']
})
export class RetraitComponent implements OnInit {
  public opForm!: FormGroup;
  public submitted = false;
  isSuccessed: boolean = false;
  showDetails: boolean = false;
  isError: string = '';

  compte!: Compte;

  constructor(
    private formBuilder: FormBuilder,
    private compteService: CompteService,
    private operationService: OperationService
  ) {}

  ngOnInit(): void {
    this.opForm = this.formBuilder.group({
      montant: ['', [Validators.required, Validators.min(0.01)]],
      numCompte: ['', [Validators.required]],
      type: ['CC', [Validators.required]] // Valeur par défaut
    });
  }

  get fb(): any {
    return this.opForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.opForm.invalid) {
      return;
    }

    const data = {
      numCompte: this.fb.numCompte.value,
      amount: parseFloat(this.fb.montant.value) // Convertir en nombre
    };

    this.operationService.operationRetraits(data).subscribe({
      next: (response) => {
        this.isError = '';
        this.isSuccessed = true;
        // Réinitialiser le formulaire après succès
        this.opForm.reset();
        this.opForm.patchValue({ type: 'CC' }); // Remettre valeur par défaut
        this.submitted = false;
        this.showDetails = false;
      },
      error: (err) => {
        this.isError = err?.error?.message || 'Erreur lors du retrait';
        this.isSuccessed = false;
      }
    });
  }

  onKeyUp(event: any) {
    const numero = event.target.value?.trim();
    const type = this.fb.type.value;

    if (numero && type) {
      this.compteService.getCompte(numero, type).subscribe({
        next: (response: any) => {
          const compte = response?.body;
          if (compte) {
            this.compte = {
              numCompte: compte.numCompte,
              createdAt: compte.createdAt,
              balance: compte.balance,
              tauxInteret: compte.tauxInteret,
              decouvert: compte.decouvert,
              client: compte.client,
              status: compte.status
            } as Compte;
            this.showDetails = true;
            this.isError = '';
          }
        },
        error: (err: any) => {
          this.isError = err?.error?.message || 'Compte introuvable';
          this.compte = {} as Compte;
          this.showDetails = false;
        }
      });
    } else {
      this.showDetails = false;
    }
  }

  // Méthode pour réinitialiser le formulaire
  resetForm() {
    this.opForm.reset();
    this.opForm.patchValue({ type: 'CC' });
    this.submitted = false;
    this.isSuccessed = false;
    this.showDetails = false;
    this.isError = '';
    this.compte = {} as Compte;
  }
}