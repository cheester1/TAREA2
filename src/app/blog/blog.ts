import { Component, AfterViewInit } from '@angular/core';

interface BlogEntry {
  title: string;
  date: string;
  image: string;
  categories: string[];
}

const BLOG_CATEGORIES = [
  { key: 'todos', label: 'TODOS', color: '#FF9900' },
  { key: 'tips', label: 'TIPS DE APRENDIZAJE', color: '#0074C7' },
  { key: 'bienestar', label: 'BIENESTAR ESTUDIANTIL', color: '#0074C7' },
  { key: 'padres', label: 'ESCUELA PARA PADRES', color: '#0074C7' },
  { key: 'propuesta', label: 'PROPUESTA EDUCATIVA', color: '#0074C7' },
];

const BLOG_ENTRIES: BlogEntry[] = [
  {
    title: 'Importancia de inglés en los niños: ¿Por qué debemos preocuparnos por el nivel y tipo de enseñanza de inglés en el colegio de tus hijos ?',
    date: 'abril 14, 2023',
    image: 'img/english-kids.jpg',
    categories: ['propuesta'],
  },
  {
    title: '8 tips para prepararse para el regreso a clases',
    date: 'febrero 26, 2023',
    image: 'img/tips-back-to-school.jpg',
    categories: ['bienestar', 'tips'],
  },
  {
    title: 'Cómo fomentar el hábito de estudio en los adolescentes',
    date: 'febrero 15, 2023',
    image: 'img/study-habit.jpg',
    categories: ['bienestar', 'tips'],
  },
  {
    title: 'Cómo elegir una secundaria ideal para mi hijo adolescente',
    date: 'febrero 10, 2023',
    image: 'img/highschool-choice.jpg',
    categories: ['bienestar', 'propuesta'],
  },
  {
    title: 'Cómo preparar a un adolescente para la universidad',
    date: 'enero 10, 2023',
    image: 'img/prepare-university.jpg',
    categories: ['bienestar', 'propuesta', 'tips'],
  },
  {
    title: 'Importancia del colegio secundaria en jóvenes',
    date: 'diciembre 21, 2022',
    image: 'img/secondary-importance.jpg',
    categories: ['bienestar', 'propuesta'],
  },
  {
    title: '¿Cómo ayudar a tu hijo con las tareas del colegio?',
    date: 'diciembre 15, 2022',
    image: 'img/homework-help.jpg',
    categories: ['bienestar'],
  },
];

@Component({
  selector: 'app-blog',
  templateUrl: './blog.html',
  styleUrl: './blog.css',
  standalone: true,
  imports: []
})
export class Blog implements AfterViewInit {
  private currentCategory: string = 'todos';

  ngAfterViewInit() {
    this.renderCategories();
    this.renderEntries();
    // Exponemos selectCategory al DOM
    (window as any).selectCategory = (cat: string) => this.selectCategory(cat);
  }

  selectCategory(cat: string) {
    this.currentCategory = cat;
    this.renderCategories();
    this.renderEntries();
  }

  private renderCategories() {
    BLOG_CATEGORIES.forEach(cat => {
      const el = document.getElementById('cat-' + cat.key);
      if (el) {
        el.classList.toggle('selected', cat.key === this.currentCategory);
        el.style.color = cat.key === this.currentCategory ? '#FF9900' : '#0074C7';
      }
    });
  }

  private renderEntries() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;
    let entries = this.currentCategory === 'todos'
      ? BLOG_ENTRIES
      : BLOG_ENTRIES.filter(e => e.categories.includes(this.currentCategory));
    grid.innerHTML = '';
    entries.forEach(entry => {
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.innerHTML = `
        <div class="blog-card-img" style="background-image:url('${entry.image}')"></div>
        <div class="blog-card-category">
          ${entry.categories.map(cat =>
              BLOG_CATEGORIES.find(c => c.key === cat)?.label
            ).join(' / ')}
        </div>
        <div class="blog-card-content">
          <h2>${entry.title}</h2>
          <div class="blog-card-date">${entry.date}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  }
}
