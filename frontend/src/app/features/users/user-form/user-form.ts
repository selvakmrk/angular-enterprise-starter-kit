import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { UserService, User } from '../../../core/services/user.service';

@Component({
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  protected readonly form = this.fb.nonNullable.group({
    name:   ['', Validators.required],
    email:  ['', [Validators.required, Validators.email]],
    role:   ['User' as string, Validators.required],
    status: ['Active' as string, Validators.required],
  });

  protected isEdit = false;
  protected userId?: number;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.userId = Number(idParam);
      this.userService.getUserById(this.userId).subscribe(user => {
        if (user) {
          this.form.patchValue(user);
        }
      });
    }
  }

  protected save(): void {
    if (this.form.invalid) return;
    const payload = this.form.getRawValue() as Omit<User, 'id'>;
    if (this.isEdit) {
      console.log('Update user', this.userId, payload);
    } else {
      console.log('Create user', payload);
    }
    this.router.navigate(['/users']);
  }

  protected cancel(): void {
    this.router.navigate(['/users']);
  }
}
