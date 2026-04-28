import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { HomeComponent } from './home/home.component';
import { ProductsComponent } from './products/products/products.component';
import { CartPageComponent } from './cart/cart-page/cart-page.component';
import { RegisterComponent } from './auth/register/register.component';
import { OrderHistoryComponent } from './order/order-history/order-history.component';
import { ProfilePageComponent } from './user/profile-page/profile-page.component';
import { AdminProductsComponent } from './admin/admin-products/admin-products.component';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'products', component: ProductsComponent }, 
  { path: 'cart', component: CartPageComponent },
  { path: 'orders', component: OrderHistoryComponent },
  { path: 'profile', component: ProfilePageComponent },

  { 
    path: 'admin/products', 
    component: AdminProductsComponent,
    canActivate: [adminGuard]
  }
];