import { AfterViewInit, Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('portfolio-website');
  protected readonly activeSection = signal('hero');
  protected readonly isMenuOpen = signal(false);

  private readonly sectionIds = [
    'hero',
    'about',
    'skills',
    'experience',
    'projects',
    'resume',
    'contact'
  ];

  ngAfterViewInit(): void {
    this.updateActiveSection();
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  @HostListener('window:scroll')
  protected updateActiveSection(): void {
    const page = document.documentElement;
    const isAtBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 8;

    if (isAtBottom) {
      this.activeSection.set('contact');
      return;
    }

    const offset = 140;
    let currentSection = 'hero';

    for (const sectionId of this.sectionIds) {
      const section = document.getElementById(sectionId);

      if (section && section.getBoundingClientRect().top <= offset) {
        currentSection = sectionId;
      }
    }

    this.activeSection.set(currentSection);
  }

  @HostListener('click', ['$event'])
  protected scrollToSection(event: MouseEvent): void {
    const link = (event.target as HTMLElement).closest('a[href^="#"]');

    if (!link) {
      return;
    }

    const targetId = link.getAttribute('href');

    if (!targetId || targetId === '#') {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    this.isMenuOpen.set(false);
    this.activeSection.set(targetId.slice(1));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
