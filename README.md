# Disneyland E-commerce 🏰🛒

Um sistema completo de e-commerce desenvolvido como projeto acadêmico, focado na gestão de produtos, clientes e pedidos, utilizando uma arquitetura moderna e escalável.

## 🚀 Tecnologias Utilizadas

### Backend (Spring Boot)
- **Java 17+**
- **Spring Data JPA**: Persistência de dados.
- **MySQL**: Banco de dados relacional com múltiplas fontes (Admin/Client).
- **Maven**: Gerenciamento de dependências.

### Frontend (Angular)
- **TypeScript**
- **Angular Material**: Interface de usuário moderna.
- **RxJS**: Gerenciamento de estados e chamadas assíncronas.

## 🛠️ Arquitetura do Sistema

O projeto foi construído separando as responsabilidades entre cliente e administração:
- **Backend**: Implementação de controllers REST e lógica de negócio.
- **Database**: Configuração de múltiplas fontes de dados (Admin e Client) para isolamento de privilégios.
- **Frontend**: SPA (Single Page Application) responsiva e integrada à API.

## ⚙️ Como Executar o Projeto

### Pré-requisitos
- JDK 17
- Node.js & Angular CLI
- MySQL Server

### Passo 1: Configurar o Banco de Dados
Crie os schemas necessários no MySQL e ajuste as credenciais no arquivo `application.properties` do backend.

### Passo 2: Iniciar o Backend
```bash
cd disneyland-backend
mvn spring-boot:run

### Passo 3: Iniciar o Frontend

cd disneyland-frontend
npm install
ng serve

Acesse http://localhost:4200 para visualizar a aplicação.