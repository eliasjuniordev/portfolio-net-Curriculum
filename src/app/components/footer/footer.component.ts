import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styles: ``
})
export class FooterComponent {
  anoAtual = new Date().getFullYear();
  
  linkLinkedin = 'https://linkedin.com/in/eliasjr10';
  linkGithub = 'https://github.com/eliasjuniordev';
  seuEmail = 'eliasjrex@hotmail.com';
}