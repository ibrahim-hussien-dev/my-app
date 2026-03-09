import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
})
export class ProjectsComponent {
  readonly projects = [
    {
      title: 'TaskFlow Dashboard',
      stack: 'MongoDB, Express, Angular, Node.js',
      summary: 'Role-based task management with analytics and sprint planning.',
    },
    {
      title: 'StorePulse Commerce',
      stack: 'MongoDB, Express, React, Node.js',
      summary: 'Product catalog and checkout experience with inventory sync.',
    },
    {
      title: 'Campus Connect',
      stack: 'MongoDB, Express, Angular, Node.js',
      summary: 'Community portal for events, messaging, and announcements.',
    },
  ];
}
