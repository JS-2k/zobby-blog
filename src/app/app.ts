import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideArrowUpRight,
  LucideClapperboard,
  LucideHouse,
  LucideMenu,
  LucideNewspaper,
  LucideRocket,
  LucideSearch,
} from '@lucide/angular';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    LucideArrowUpRight,
    LucideClapperboard,
    LucideHouse,
    LucideMenu,
    LucideNewspaper,
    LucideRocket,
    LucideSearch,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly navItems = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'Stories', path: '/stories', icon: 'stories' },
    { label: 'Shorts', path: '/shorts', icon: 'shorts' },
    { label: 'Build In Public', path: '/build-in-public', icon: 'build' },
  ];
}
