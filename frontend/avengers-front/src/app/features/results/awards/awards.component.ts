import { Component, OnInit } from '@angular/core';
import { AwardsService } from './service/awards.service';

@Component({
  selector: 'app-awards',
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent implements OnInit {
  loading: boolean = true;
  data: any = null;
  errorMessage: string | null = null;

  constructor(private readonly awardsService: AwardsService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.loading = true;
    this.errorMessage = null;

    this.awardsService.getAwards().subscribe({
      next: (res: any) => {
        this.data = res;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo conectar con el backend de Avengers.';
        this.loading = false;
      }
    });
  }
}