import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styles: ``
})
export class ExperienceComponent {
  experiences = [
    {
      period: '2025 - Atual',
      role: 'Desenvolvedor Full Stack .NET',
      company: 'Engesoftware',
      description: 'Atuação no desenvolvimento ponta a ponta de soluções modernas utilizando Angular no front-end integrado a arquiteturas Serverless com Azure Functions no back-end. Responsável pela modelagem e persistência de dados altamente disponíveis utilizando Azure Cosmos DB, gerenciamento de ciclo de vida e automação de deploys no Azure DevOps, seguindo a metodologia ágil Scrum.',
      skills: ['Angular', 'Azure Functions', 'Azure Cosmos DB', 'Azure DevOps', 'Serverless', 'Scrum']
    },
    {
      period: '2021 - 2025',
      role: 'Desenvolvedor Back-End Júnior',
      company: 'Simpress',
      description: 'Desenvolvimento e manutenção de aplicações corporativas, sendo responsável pela implementação de melhorias e novas funcionalidades em sistemas existentes. Atuação focada na criação de APIs, integrações entre plataformas, suporte técnico contínuo e manutenção de sistemas legados baseados em ASP Classic.',
      skills: ['C#', 'APIs', 'ASP Classic', 'Integrações', 'SQL Server', 'Git']
    }
  ];
}