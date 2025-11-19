import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [NgFor, RouterModule],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.css'
})
export class SideNavComponent {
  navItems = [
    { label: 'Inicio', path: '/home', icon: '🏠' },
    { label: 'Demo', path: '/demo', icon: '🧪' }
  ];
}
