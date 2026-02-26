import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import {ContactsDetails} from '../../Models/contacts-details';
import {ContactService} from '../../Services/contact-service';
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
import {ContactModal} from '../contact-modal/contact-modal';

@Component({
  selector: 'app-contacts-index',
  imports: [
    MatCardModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatInputModule,
    MatFormFieldModule,
    MatProgressBarModule,
    MatIconModule,
    MatTooltipModule,
    MatToolbarModule,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './contacts-index.html',
  styleUrl: './contacts-index.css',
})
export class ContactsIndex implements AfterViewInit {

  displayedColumns:string[] = ['id', 'fullname', 'email', 'age', 'document_number', 'entity_name', 'actions'];
  dataSource: MatTableDataSource<ContactsDetails>;
  isLoading: boolean = false;
  errorMessage: string = '';

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private route: Router, private contactService: ContactService, private dialog: MatDialog)
  {
    this.dataSource = new MatTableDataSource();
  }

  ngAfterViewInit(): void
  {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnInit():void
  {
    this.IndexContacts();
  }

  IndexContacts():void
  {
    this.isLoading = true;
    this.contactService.IndexContact().subscribe({
      next: (data) => {
        this.isLoading = false;
        this.dataSource.data = data.map(item => ({
          ...item,
          fullname: `${item.firstname} ${item.lastname}`,
        }));
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => {
        this.isLoading = false;
        this.dataSource.data = [];
        this.dataSource.paginator = this.paginator;
        this.dataSource.paginator = this.paginator;
        this.errorMessage = err.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.errorMessage
        });
      }
    });
  }

  OpenDialog(id:number):void
  {
    const dialogRef = this.dialog.open(ContactModal, {
      width: '500px',
      maxHeight: '90vw',
      disableClose: true,
      data: {id: id}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == true)
      {
        this.IndexContacts();
      }
    });
  }

  ApplyFilter(event:Event):void
  {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator)
    {
      this.dataSource.paginator.firstPage();
    }
  }

  ConfirmDeleteEntity(id: number):void
  {
    Swal.fire({
      title: 'Advertencia',
      icon: 'warning',
      text: 'Esta seguro de querer eliminar el contacto seleccionado',
      showCancelButton: true,
      confirmButtonText: 'Si, Eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed)
      {
        this.DeleteContact(id);
      }
    });
  }

  DeleteContact(id:number):void
  {
    this.contactService.DeleteContact(id).subscribe({
      next: (data) => {
        Swal.fire({
          icon: 'success',
          title: 'Exito',
          text: 'Se ha eliminado el contacto con exito'
        });
        this.IndexContacts();
      },
      error: (err) => {
       this.errorMessage = err.message;
       Swal.fire({
         icon: 'error',
         title: 'Ha ocurrido un error',
         text: this.errorMessage
       });
      }
    });
  }
}
