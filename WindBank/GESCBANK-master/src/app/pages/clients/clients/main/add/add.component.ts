import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '../../../../../core/services/client.service';
import { Client } from '../../../../../core/models/client.model';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {
  public customerForm!: FormGroup;
  public submitted = false;
  public isSuccessed = false;
  public idClient: number = 0;
  public name: string = '';
  public showCompteForm: boolean = false;

  constructor(private formBuilder: FormBuilder, private clientService: ClientService) {}

  ngOnInit(): void {
   this.customerForm = this.formBuilder.group({
  firstName: ['', Validators.required],
  lastName: ['', Validators.required],
  telephone: ['', Validators.required],
  birthday: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]],
  address: ['']
});

  }

  get fb(): any {
    return this.customerForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.customerForm.invalid) return;

    const client: Client = {
  firstName: this.fb.firstName.value,
  lastName: this.fb.lastName.value,
  telephone: this.fb.telephone.value,
  email: this.fb.email.value,
  birthday: this.fb.birthday.value,
  address: this.fb.address.value
};

    this.clientService.postClients(client).subscribe({
      next: data => {
        this.idClient = data.id ?? 0;
        this.name = `${client.firstName} ${client.lastName}`;
        this.isSuccessed = true;
        this.showCompteForm = true;
      },
      error: err => console.error(err)
    });
  }
}
