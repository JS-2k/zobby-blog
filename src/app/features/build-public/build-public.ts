import { Component } from '@angular/core';
import { LucideCheckCircle2, LucideRocket, LucideTrendingUp } from '@lucide/angular';

@Component({
  selector: 'app-build-public',
  imports: [LucideCheckCircle2, LucideRocket, LucideTrendingUp],
  templateUrl: './build-public.html',
})
export class BuildPublic {
  protected readonly updates = [
    {
      week: 'Week 01',
      title: 'Launched the first Zobby founder story format',
      metric: '6 story leads',
      note: 'Interview template, article outline, and Shorts conversion flow created.',
    },
    {
      week: 'Week 02',
      title: 'Built the revenue report structure',
      metric: '3 case studies',
      note: 'Tracked traffic, pricing changes, conversion learnings, and founder mistakes.',
    },
    {
      week: 'Week 03',
      title: 'Started the Shorts publishing queue',
      metric: '12 scripts',
      note: 'Each article now has a companion short-form script and headline angle.',
    },
  ];
}
