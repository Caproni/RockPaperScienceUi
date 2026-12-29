import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
    title: 'Rock Paper Science'
  },
  {
    path: 'meta',
    loadComponent: () => import('./meta/meta.component').then((m) => m.MetaComponent),
    title: 'Meta | Rock Paper Science'
  },
  {
    path: 'blog/:id',
    loadComponent: () => import('./blog-detail/blog-detail.component').then((m) => m.BlogDetailComponent),
    title: 'Article | Rock Paper Science'
  },
  {
    path: 'biology',
    loadComponent: () => import('./category/category.component').then((m) => m.CategoryComponent),
    data: { title: 'Biology', theme: 'biology' },
    title: 'Biology | Rock Paper Science'
  },
  {
    path: 'chemistry',
    loadComponent: () => import('./category/category.component').then((m) => m.CategoryComponent),
    data: { title: 'Chemistry', theme: 'chemistry' },
    title: 'Chemistry | Rock Paper Science'
  },
  {
    path: 'climate',
    loadComponent: () => import('./climate/climate.component').then((m) => m.ClimateComponent),
    title: 'Climate | Rock Paper Science'
  },
  {
    path: 'computing-and-code',
    loadComponent: () => import('./computing-code/computing-code.component').then((m) => m.ComputingCodeComponent),
    title: 'Computing & Code | Rock Paper Science'
  },
  {
    path: 'data-science',
    loadComponent: () => import('./category/category.component').then((m) => m.CategoryComponent),
    data: { title: 'Data Science', theme: 'data-science' },
    title: 'Data Science | Rock Paper Science'
  },
  {
    path: 'mathematics',
    loadComponent: () => import('./category/category.component').then((m) => m.CategoryComponent),
    data: { title: 'Mathematics', theme: 'mathematics' },
    title: 'Mathematics | Rock Paper Science'
  },
  {
    path: 'physics',
    loadComponent: () => import('./category/category.component').then((m) => m.CategoryComponent),
    data: { title: 'Physics', theme: 'physics' },
    title: 'Physics | Rock Paper Science'
  },
  {
    path: 'poetry-prose',
    loadComponent: () => import('./poetry-prose/poetry-prose.component').then((m) => m.PoetryProseComponent),
    title: 'Poetry & Prose | Rock Paper Science'
  },
  {
    path: '**',
    loadComponent: () => import('./no-page/no-page.component').then((m) => m.NoPageComponent),
    title: 'Page Not Found | Rock Paper Science'
  }
];
