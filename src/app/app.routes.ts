import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Login } from './login/login';
import { Signup } from './signup/signup'; // <-- import signup
import { Collections } from './collections/collections';
import { GownComponent } from './gown/gown';
import { PantsComponent } from './pants/pants';
import { ShirtsComponent } from './shirts/shirts';
import { JewelComponent } from './jewel/jewel';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup }, // <-- added route

  {
    path: 'collections',
    component: Collections,
    children: [
      { path: 'gown', component: GownComponent },
      { path: 'pants', component: PantsComponent},
      { path: 'shirt', component: ShirtsComponent },
      { path: 'jewel', component: JewelComponent },
    ]
  },
];
