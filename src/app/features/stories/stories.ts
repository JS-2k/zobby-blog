import { Component } from '@angular/core';
import { LucideArrowUpRight, LucideClock, LucideMessageCircle, LucideThumbsUp } from '@lucide/angular';

import { POSTS } from '../blog-home/data/blog-content';

@Component({
  selector: 'app-stories',
  imports: [LucideArrowUpRight, LucideClock, LucideMessageCircle, LucideThumbsUp],
  templateUrl: './stories.html',
})
export class Stories {
  protected readonly stories = POSTS;
}
