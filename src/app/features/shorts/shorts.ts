import { Component } from '@angular/core';
import { LucidePlay, LucideVideo } from '@lucide/angular';

@Component({
  selector: 'app-shorts',
  imports: [LucidePlay, LucideVideo],
  templateUrl: './shorts.html',
})
export class Shorts {
  protected readonly shorts = [
    {
      title: 'How a SaaS founder found first users without ads',
      format: '42 sec',
      hook: 'A cold DM experiment that booked 11 interviews.',
    },
    {
      title: 'The $10k MRR pricing change nobody noticed at first',
      format: '58 sec',
      hook: 'One removed plan changed the customer quality.',
    },
    {
      title: 'Why boring workflow SaaS keeps printing cash',
      format: '47 sec',
      hook: 'The unsexy categories with real retention.',
    },
    {
      title: 'A founder turned one AI workflow into retainers',
      format: '51 sec',
      hook: 'From automation demo to repeatable service product.',
    },
  ];
}
