// src/app/core/models/client.model.ts

export interface Client {
  id?: number;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  birthday: string;
  address?: string; // ✅ Ajout de cette ligne
}
