import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import {Entity} from '../../Models/entity';
import {DeleteEntities} from '../../Models/delete-entities';
import {EntitiesService} from '../../Services/entities-service';
import {Router} from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatPaginatorModule, MatPaginator} from '@angular/material/paginator';
import {MatSortModule, MatSort} from '@angular/material/sort';
import {MatTableModule, MatTableDataSource} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule, MatDialog} from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {EntityModal} from '../entity-modal/entity-modal';

@Component({
  selector: 'app-entites-index',
  standalone: true,
  imports: [
    MatCardModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatIconModule,
    MatToolbarModule,
    MatTooltipModule,
    MatButtonModule,
    MatDialogModule,
    MatCheckboxModule
  ],
  templateUrl: './entites-index.html',
  styleUrl: './entites-index.css',
})
export class EntitesIndex implements AfterViewInit {
  displayedColumns: string[] = ['id', 'name', 'description', 'state', 'actions'];
  dataSource: MatTableDataSource<Entity>;
  isLoading = false;
  errorMessage: string = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private router: Router, private entityService: EntitiesService, private dialog: MatDialog)
  {
    this.dataSource = new MatTableDataSource();
  }

  ngAfterViewInit(): void
  {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void
  {
    this.IndexEntities();
  }

  IndexEntities():void
  {
    this.isLoading = true;
    this.entityService.IndexEntity().subscribe({
      next: (data) =>
      {
        this.isLoading = false;
        this.dataSource.data = data.map(item => ({
          ...item,
          state: false
        }));
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) =>
      {
        this.isLoading = false;
        this.errorMessage = err.message;
        this.dataSource.data = [];
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.errorMessage,
        });
      }
    });
  }

  OpenDialog(id: number):void
  {
    const dialogRef = this.dialog.open(EntityModal, {
      width: '500px',
      maxHeight: '90vw',
      disableClose: true,
      data: {id: id}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true)
      {
        this.IndexEntities();
      }
    });
  }

  ApplyFilter(event: Event)
  {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator)
    {
      this.dataSource.paginator.firstPage();
    }
  }

  ToggleState(element: any, value: boolean)
  {
    element.state = value;
  }

  ConfirmDeleteEntity():void
  {
    Swal.fire({
      title: 'Advertencia',
      icon: 'warning',
      text: 'Esta seguro de querer eliminar las entidades seleccionadas',
      showCancelButton: true,
      confirmButtonText: 'Si, Eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed)
      {
        const idsSelected: number[] = this.dataSource.data.filter(e => e.state).map(e => e.id);
        const entities: DeleteEntities = {
          ids: idsSelected,
        }
        this.DeleteEntities(entities);
      }
    });
  }

  DeleteEntities(entities: DeleteEntities)
  {
    if (entities.ids.length == 0)
    {
      Swal.fire({
        icon: 'warning',
        title: 'Advertencia',
        text: 'No has seleccionado ninguna entidad a eliminar'
      });
    }
    else
    {
      this.entityService.DeleteAll(entities).subscribe({
        next: (result) =>
        {
          Swal.fire({
            icon: 'success',
            title: 'Exito',
            text: 'Se ha eliminado con exito las entidades seleccionadas'
          });
          this.IndexEntities();
        },
        error: (err) =>
        {
          this.errorMessage = err.message;
          Swal.fire({
            icon: 'error',
            title: 'Ha ocurrido un error',
            text: this.errorMessage,
          });
        }
      });
    }
  }
}
