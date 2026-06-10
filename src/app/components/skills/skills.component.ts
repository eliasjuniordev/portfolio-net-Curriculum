import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styles: ``
})
export class SkillsComponent {
  categories = [
    {
      title: 'Back-End & Arquiteturas',
      techs: ['C#', 'ASP.NET Core', 'EF Core', 'Dapper', 'ASP.NET MVC', 'API REST', 'SOAP', 'Design Patterns', 'Monólitos', 'Microsserviços', 'Serverless', 'Arquitetura Baseada em Eventos']
    },
    {
      title: 'Front-End & Bancos',
      techs: ['Angular (SPA)', 'JavaScript', 'Ajax', 'HTML5 / CSS3', 'Bootstrap', 'SQL Server', 'MongoDB', 'Cosmos DB']
    },
    {
      title: 'DevOps, Ferramentas & Ágil',
      techs: ['Docker', 'Rancher', 'Kubernetes', 'RabbitMQ', 'GitHub', 'Azure DevOps', 'Scrum']
    }
  ];
}