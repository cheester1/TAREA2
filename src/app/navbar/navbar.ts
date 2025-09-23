import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface NavbarItem {
  text: string;
  link?: string;
  icon?: string;
  submenu?: NavbarItem[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  topBarItems = [
    { icon: 'fa-solid fa-phone', text: '(01) 730-4555' },
    { icon: '', text: 'Smart Time' },
    { icon: '', text: '¡Recomienda una familia y gana!' },
    { icon: 'fa-solid fa-users', text: 'Innova Family' }
  ];

  navbarItems: NavbarItem[] = [
    {
      text: 'Propuesta Educativa',
      submenu: [
        { text: 'Nuestros Pilares', link: '/pilares' },
        {
          text: 'Nuestra Metodología',
          submenu: [
            {
              text: 'Presencial',
              submenu: [
                { text: 'Inicial', link: '/presencial/inicial' },
                { text: 'Primaria', link: '/presencial/primaria' },
                { text: 'Secundaria', link: '/presencial/secundaria' }
              ]
            }
          ]
        },
        { text: 'Charlas digitales', link: '/charlas-digitales' },
        { text: 'Visita guiada virtual', link: '/visita-guiada-virtual' },
        { text: 'Perfil de salida', link: '/perfil-salida' }
      ]
    },
    { text: 'Sedes', link: '/sedes' },
    { text: 'Visita Guiada', link: '/visita-guiada' },
    { text: 'Blog', link: '/blog' }
  ];

  activeMenuIndex: number | null = null;
  activeSubMenuIndex: number | null = null;
  activeSubSubMenuIndex: number | null = null;
  isMenuOpen = false;

  toggleMenuMobile() {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) {
      this.resetMenus();
    }
  }

  onMenuItemClick(i: number, hasSubmenu?: NavbarItem[]) {
    if (window.innerWidth <= 768) {
      if (hasSubmenu) {
        this.activeMenuIndex = (this.activeMenuIndex === i ? null : i);
        this.activeSubMenuIndex = null;
        this.activeSubSubMenuIndex = null;
      } else {
        this.toggleMenuMobile();
      }
    } else {
      if (hasSubmenu) {
        this.activeMenuIndex = (this.activeMenuIndex === i ? null : i);
        this.activeSubMenuIndex = null;
        this.activeSubSubMenuIndex = null;
      }
    }
  }

  onSubMenuClick(j: number, hasSubmenu?: NavbarItem[]) {
    if (window.innerWidth <= 768) {
      if (hasSubmenu) {
        this.activeSubMenuIndex = (this.activeSubMenuIndex === j ? null : j);
        this.activeSubSubMenuIndex = null;
      } else {
        this.toggleMenuMobile();
      }
    } else {
      if (hasSubmenu) {
        this.activeSubMenuIndex = (this.activeSubMenuIndex === j ? null : j);
        this.activeSubSubMenuIndex = null;
      }
    }
  }

  onSubSubMenuClick(k: number, hasSubmenu?: NavbarItem[]) {
    if (window.innerWidth <= 768) {
      if (hasSubmenu) {
        this.activeSubSubMenuIndex = (this.activeSubSubMenuIndex === k ? null : k);
      } else {
        this.toggleMenuMobile();
      }
    } else {
      if (hasSubmenu) {
        this.activeSubSubMenuIndex = (this.activeSubSubMenuIndex === k ? null : k);
      }
    }
  }

  resetMenus() {
    this.activeMenuIndex = null;
    this.activeSubMenuIndex = null;
    this.activeSubSubMenuIndex = null;
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth > 768 && this.isMenuOpen) {
      this.isMenuOpen = false;
      this.resetMenus();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (
      !target.closest('.navbar-link-wrapper') &&
      !target.closest('.navbar-hamburger') &&
      !target.closest('.navbar-main__center')
    ) {
      this.resetMenus();
      this.isMenuOpen = false;
    }
  }
}
