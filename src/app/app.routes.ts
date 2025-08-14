
import { Routes } from '@angular/router';
import { CrudComponent } from '../components/crudcomponent';
import { Home } from '../components/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'crud', component: CrudComponent },
];