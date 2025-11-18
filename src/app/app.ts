import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule} from '@angular/material/sidenav';
import { Header } from './layout/header/header';
import { NavbarMenu } from './layout/navbar-menu/navbar-menu';




@Component({
  selector: 'app-root',
  imports: [MatSidenavModule, Header, NavbarMenu, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('hv1');
  collapsed = signal(false);
  width = computed(() => (this.collapsed() ? 64 : 250));
}
