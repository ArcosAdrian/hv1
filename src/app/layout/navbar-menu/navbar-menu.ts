import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';


interface MenuItem {
  path: string;
  icon: string;
  label: string;
}

@Component({
  selector: 'app-navbar-menu',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './navbar-menu.html',
  styleUrl: './navbar-menu.css',
})
export class NavbarMenu {
  items = signal<MenuItem[]>([
    { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/videos', icon: 'video_library', label: 'Videos' },
    { path: '/analytics', icon: 'bar_chart', label: 'Analytics' },
    { path: '/settings', icon: 'settings', label: 'Settings' },
  ]);

  collapsed = input.required<boolean>();
}
