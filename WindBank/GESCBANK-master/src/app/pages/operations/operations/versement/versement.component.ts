import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Compte } from 'src/app/core/models/compte.model';
import { CompteService } from 'src/app/core/services/compte.service';
import { OperationService } from 'src/app/core/services/operation.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-versement',
  templateUrl: './versement.component.html',
  styleUrls: ['./versement.component.scss']
})
export class VersementComponent implements OnInit {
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
      numCompteSource: this.fb.numCompte.value,
      amount: parseFloat(this.fb.montant.value) // Convertir en nombre
    };

    this.operationService.operationVersments(data).subscribe({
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
        this.isError = err?.error?.message || 'Erreur lors du versement';
        this.isSuccessed = false;
      }
    });
  }

  onKeyUp(event: any) {
    const numero = event.target.value?.trim();
    const type = this.fb.type.value;

    console.log('🔍 DEBUG - Recherche compte:', { 
      numero, 
      type, 
      formValues: this.opForm.value,
      numeroLength: numero?.length,
      typeExists: !!type
    });

    // Vérification plus stricte
    if (numero && numero.length > 0 && type && type.length > 0) {
      console.log('📞 Appel API getCompte avec URL:', `${environment.apiUrl}/${environment.prefix}/comptes/${numero}/${type}`);
      
      this.compteService.getCompte(numero, type).subscribe({
        next: (response: any) => {
          console.log('✅ Réponse API complète:', response);
          console.log('✅ Type de réponse:', typeof response);
          console.log('✅ Clés de la réponse:', Object.keys(response || {}));
          
          // Testez différentes structures de réponse
          let compte = null;
          if (response?.body) {
            compte = response.body;
            console.log('📊 Compte trouvé dans response.body:', compte);
          } else if (response?.data) {
            compte = response.data;
            console.log('📊 Compte trouvé dans response.data:', compte);
          } else if (response && typeof response === 'object' && response.numCompte) {
            compte = response;
            console.log('📊 Compte trouvé directement dans response:', compte);
          }
          
          if (compte && compte.numCompte) {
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
            
            console.log('✅ Compte assigné avec succès:', this.compte);
            console.log('✅ showDetails mis à:', this.showDetails);
            console.log('✅ Client info:', this.compte.client);
            
            // Forcer la détection des changements
            setTimeout(() => {
              console.log('🔄 Après timeout - showDetails:', this.showDetails);
            }, 100);
            
          } else {
            console.log('❌ Structure de compte invalide:', compte);
            this.isError = 'Données de compte invalides';
            this.showDetails = false;
          }
        },
        error: (err: any) => {
          console.log('❌ Erreur API complète:', err);
          console.log('❌ Status:', err.status);
          console.log('❌ Message:', err.message);
          console.log('❌ Error body:', err.error);
          
          this.isError = err?.error?.message || err?.message || 'Compte introuvable';
          this.compte = {} as Compte;
          this.showDetails = false;
        }
      });
    } else {
      console.log('⚠️ Données manquantes ou invalides:', { 
        numero, 
        type, 
        numeroValid: !!(numero && numero.length > 0),
        typeValid: !!(type && type.length > 0)
      });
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

  // Méthode de test pour déboguer
  testRecherche() {
    console.log('🧪 TEST - Valeurs du formulaire:', this.opForm.value);
    console.log('🧪 TEST - Contrôles du formulaire:', {
      numCompte: this.fb.numCompte.value,
      type: this.fb.type.value,
      montant: this.fb.montant.value
    });
    
    // Test manuel avec des valeurs
    const testEvent = {
      target: { value: this.fb.numCompte.value }
    };
    this.onKeyUp(testEvent);
  }
}