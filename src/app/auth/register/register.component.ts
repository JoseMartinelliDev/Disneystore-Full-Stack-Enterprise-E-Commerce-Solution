import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerData = {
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

  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private http:HttpClient
  ) {}

  onCepBlur(): void {
    const cep = this.registerData.address.cep.replace(/\D/g, '');
    if (cep.length === 8) {
      this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`).subscribe({
        
        // Sucesso
        next: (data) => {
          if (data.erro) {
            this.errorMessage = 'CEP não encontrado.';
            return;
          }
          this.registerData.address.rua = data.logradouro;
          this.registerData.address.bairro = data.bairro;
          this.registerData.address.cidade = data.localidade;
          this.registerData.address.estado = data.uf;
          this.registerData.address.complemento = data.complemento
        },
        error: () => {
          this.errorMessage = 'Erro ao consultar o CEP.';
        }
      });
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    this.authService.register(this.registerData).subscribe({
      
      next: (response) => {
        console.log('Registo bem-sucedido!', response);
        alert('Conta criada com sucesso! Por favor, faça o login.');
        this.router.navigate(['/login']); 
      },
      
      error: (err) => {
        console.error('Erro no registo', err);
        
        if (err.status === 400 && err.error) {
          const errorMessages = Object.values(err.error);
          this.errorMessage = errorMessages.length > 0 ? (errorMessages[0] as string) : 'Dados inválidos.';

        } else {
          this.errorMessage = 'Não foi possível criar a conta. Tente novamente mais tarde.';
        }
      }
    });
  }
}