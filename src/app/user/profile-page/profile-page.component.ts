import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../user.service';
import { AuthService } from '../../auth/auth.service';
import { HttpClient } from '@angular/common/http'; 

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css']
})
export class ProfilePageComponent implements OnInit {
  profileData = {
    name: '',
    username: '',
    password: '',
    cpf: '',
    address: {
      cep: '',
      rua: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: ''
    }
  };
  
  isLoading = true;
  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.userService.getMyProfile().subscribe({
      next: (response) => {
        const user = response.userDetails;
        this.profileData.name = user.name;
        this.profileData.username = user.username;
        this.profileData.cpf = user.cpf;
        this.profileData.address = user.address;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Falha ao carregar o perfil.';
        this.isLoading = false;
      }
    });
  }
  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    const requestPayload = {
      ...this.profileData,
      password: this.profileData.password || null
    };

    this.userService.updateMyProfile(requestPayload).subscribe({
      next: (response) => {
        this.successMessage = 'Perfil atualizado com sucesso!';
        this.loadProfile(); 
      },
      error: (err) => {
        if (err.status === 400 && err.error) {
          const errorMessages = Object.values(err.error);
          this.errorMessage = errorMessages.length > 0 ? (errorMessages[0] as string) : 'Dados inválidos.';
        } else {
          this.errorMessage = 'Erro ao atualizar o perfil.';
        }
      }
    });
  }
  onCepBlur(): void {
    const cep = this.profileData.address.cep.replace(/\D/g, '');
    if (cep.length === 8) {
      this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`).subscribe({
        next: (data) => {
          if (data.erro) return;
          this.profileData.address.rua = data.logradouro;
          this.profileData.address.bairro = data.bairro;
          this.profileData.address.cidade = data.localidade;
          this.profileData.address.estado = data.uf;
          this.profileData.address.complemento = data.complemento;
        }
      });
    }
  }
}