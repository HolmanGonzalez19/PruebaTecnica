import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['id', 'name', 'username', 'email', 'city', 'telefono'];
  info = new MatTableDataSource<any>();
  @ViewChild(MatPaginator) paginador!: MatPaginator;

  negrilla = false;

  constructor(
    private apiService: ApiService
  ) { }

  ngOnInit(): void {
    this.info.filterPredicate = (dato, filter: string): boolean => {
      const text = filter.trim().toLowerCase();

      return (
        dato.name?.toLowerCase().includes(text) ||
        dato.username?.toLowerCase().includes(text) ||
        dato.address?.city?.toLowerCase().includes(text)
      );
    };
    this.llenarInfo();
  }

  llenarInfo() {
    this.apiService.getInfo().subscribe(data => {
      this.info.data = data;
    })
  }

  ngAfterViewInit() {
    this.info.paginator = this.paginador;
  }

  filtro(valor: string) {
    this.info.filter = valor.trim().toLowerCase();
    if (this.info.paginator) {
      this.info.paginator.firstPage();
    }
  }

  toggleNegrilla(value: boolean) {
    this.negrilla = value;
  }

}
