import { Component, Input, OnInit, TemplateRef } from '@angular/core';

@Component({
    selector: 'app-page-header',
    templateUrl: './page-header.component.html',
    styleUrls: ['./page-header.component.scss']
})
export class PageHeaderComponent  {
    user_role: string =  'admin';
    public navs =  [
        { path: '/home', name: 'Home',  role: 'admin' },
        //{ path: '/groups', name: 'Groupes',  role: 'admin' },
       // { path: '/employees', name: 'Employés',  role: 'admin' },
        //{ path: '/agences', name: 'Agences',  role: 'admin' },
        { path: '/clients', name: 'Clients',  role: 'admin' },
        { path: '/comptes', name: 'Comptes',  role: 'admin' },
        { path: '/operations', name: 'Opérations',  role: 'admin' },
        //{ path: '/dashboard', name: 'Dashboard',  role: 'admin' },
       // { path: '/espace-client', name: 'Espace Client',  role: 'client' }
    ]
 }