import { Routes } from '@angular/router';

import { BlogHome } from './features/blog-home/blog-home';
import { BuildPublic } from './features/build-public/build-public';
import { Shorts } from './features/shorts/shorts';
import { Stories } from './features/stories/stories';

export const routes: Routes = [
  { path: '', component: BlogHome, title: 'Zobby' },
  { path: 'stories', component: Stories, title: 'Stories | Zobby' },
  { path: 'shorts', component: Shorts, title: 'Shorts | Zobby' },
  { path: 'build-in-public', component: BuildPublic, title: 'Build In Public | Zobby' },
  { path: '**', redirectTo: '' },
];
