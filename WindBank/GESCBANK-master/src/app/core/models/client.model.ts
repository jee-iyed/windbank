export interface Client {
  id?: number;            // ✅ ID facultatif, mais présent si la BDD le renvoie
  firstName: string;
  lastName: string;
  telephone: string;
  email: string;
  birthday: Date;
  address?: string;
}
