import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { NotFound } from './pages/not-found/not-found';
import { Products } from './pages/products/products';
import { Product } from './pages/product/product';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
    {path: '',redirectTo: '/home', pathMatch: 'full'},
    {path: 'home',component: Home},
    {path: 'about',component: About},
    {path: 'contact',component: Contact},    
    {path: 'products/:id', loadChildren: () => import('./pages/products/products').then(m => m.Products), component:Product},
    {path: 'products', component:Products},
    {path: 'admin',canActivate: [adminGuard], loadChildren: () => import('./pages/admin/admin.routes').then(m => m.ADMIN_ROUTES)},
    {path: '**',component: NotFound },
    
    
];
