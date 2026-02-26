import { Routes } from '@angular/router';

export const routes: Routes = [
  {path:'', loadComponent: () => import('./Components/home/home').then(m => m.Home), children:[
      {path: 'contacts', loadComponent: () => import('./Components/contacts-index/contacts-index').then(m => m.ContactsIndex)},
      {path: 'entities', loadComponent: () => import('./Components/entites-index/entites-index').then(m => m.EntitesIndex)}
    ]}
];
