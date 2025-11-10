import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from 'src/app/core/services/supabase.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  singInForm!: FormGroup;
  submitted = false;
  isSuccessed = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private supabaseService: SupabaseService
  ) {}

  ngOnInit(): void {
    this.singInForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: ['']
    });
  }

  get fb(): any {
    return this.singInForm.controls;
  }

  async onSubmit() {
    this.submitted = true;
    this.errorMessage = '';

    if (this.singInForm.invalid) return;

    const { username, password } = this.singInForm.value;

    const { data, error } = await this.supabaseService.signIn(username, password);

    if (error || !data) {
      this.errorMessage = error?.message || 'Invalid login credentials. Please try again.';
      return;
    }

    this.isSuccessed = true;
    this.router.navigateByUrl('/home');
  }
}
