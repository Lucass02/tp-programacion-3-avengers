import { Component, OnInit } from '@angular/core';
import { AwardsService } from './service/awards.service';

@Component({
  selector: 'app-awards',
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent implements OnInit {
  data: any = null;
  loading: boolean = true;
  error: string | null = null;

  constructor(private readonly awardsService: AwardsService) {}

  ngOnInit(): void {
    this.awardsService.getAwards().subscribe({
      next: (response) => {
        this.data = response;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al consultar premios y estadísticas:', err);
        this.error = 'Error al cargar los datos desde el backend';
        this.loading = false;
      }
    });
  }
}