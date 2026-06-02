import { Component, computed, signal } from '@angular/core';
import {
  LucideBriefcaseBusiness,
  LucideCirclePlus,
  LucideClock,
  LucideMessageCircle,
  LucideMail,
  LucidePlay,
  LucideSparkles,
  LucideThumbsUp,
  LucideTrendingUp,
  LucideVideo,
} from '@lucide/angular';

import {
  BRIEFING_SIGNALS,
  CATEGORIES,
  DIGEST_ITEMS,
  POSTS,
} from './data/blog-content';

@Component({
  selector: 'app-blog-home',
  imports: [
    LucideBriefcaseBusiness,
    LucideCirclePlus,
    LucideClock,
    LucideMessageCircle,
    LucideMail,
    LucidePlay,
    LucideSparkles,
    LucideThumbsUp,
    LucideTrendingUp,
    LucideVideo,
  ],
  templateUrl: './blog-home.html',
  styleUrl: './blog-home.css',
})
export class BlogHome {
  protected readonly categories = CATEGORIES;
  protected readonly signals = BRIEFING_SIGNALS;
  protected readonly digest = DIGEST_ITEMS;
  protected readonly posts = POSTS;
  protected readonly activeCategory = signal('All');
  protected readonly suggestedSources = [
    'Founder Stories',
    'Revenue Reports',
    'AI Businesses',
    'YouTube Shorts',
  ];

  protected readonly visiblePosts = computed(() => {
    const category = this.activeCategory();

    return category === 'All' ? this.posts : this.posts.filter((post) => post.category === category);
  });

  protected readonly featuredPost = computed(() => this.visiblePosts()[0] ?? this.posts[0]);
  protected readonly feedPosts = computed(() => this.visiblePosts().slice(1));

  protected setActiveCategory(category: string): void {
    this.activeCategory.set(category);
  }

  protected categoryButtonClasses(categoryName: string): string {
    const base =
      'group flex h-10 shrink-0 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition duration-200 sm:h-11 sm:px-4 sm:text-sm';

    if (this.activeCategory() === categoryName) {
      return `${base} border-transparent bg-purple-800 text-white shadow-[0_12px_32px_rgba(109,40,217,0.18)]`;
    }

    return `${base} border-zinc-200 bg-white text-zinc-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-950`;
  }
}
