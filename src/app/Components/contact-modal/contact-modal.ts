import { Component, inject } from '@angular/core';
import {MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {EntitiesService} from '../../Services/entities-service';
import {ContactService} from '../../Services/contact-service';
import {MatSelectModule} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import Swal from 'sweetalert2';
import {Entity} from '../../Models/entity';
import {ContactRequest} from '../../Models/contact-request';


@Component({
  selector: 'app-contact-modal',
  imports: [
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatOptionModule,
    ReactiveFormsModule,
  ],
  templateUrl: './contact-modal.html',
  styleUrl: './contact-modal.css',
})
export class ContactModal {

  formContact: FormGroup;
  messageError: string = '';
  isEdit: boolean = false;
  title: string = 'Crear';
  data = inject<any>(MAT_DIALOG_DATA);
  id: number = 0;
  entities: Entity[] = [];

  constructor(private contactService: ContactService, private entityService: EntitiesService, private dialogRef: MatDialogRef<ContactModal>, private fb: FormBuilder)
  {
    this.formContact = fb.group({
      firstname: ['', [Validators.required, Validators.maxLength(100)]],
      lastname: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.pattern(/^[0-9]+$/)]],
      entityId: [0, [Validators.required]],
      documentNumber: ['', [Validators.required, Validators.maxLength(100)]],
    });

    this.id = this.data.id;
  }

  ngOnInit(): void
  {
    this.GetAllEntities();
    if(this.id != 0)
    {
      this.isEdit = true;
      this.title = 'Editar';
      this.GetContactById();
    }
  }

  GetContactById(): void
  {
    this.contactService.GetById(this.id).subscribe({
      next: (data) => {
        this.formContact.setValue({
          firstname: data.first_name,
          lastname: data.last_name,
          email: data.email,
          age: data.age,
          entityId: data.entity_id,
          documentNumber: data.document_number,
        });
      },
      error: (error) => {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  SaveChanges()
  {
    if (this.formContact.valid)
    {
      const contact: ContactRequest = {
        first_name: this.formContact.value.firstname,
        last_name: this.formContact.value.lastname,
        email: this.formContact.value.email,
        age: this.formContact.value.age,
        document_number: this.formContact.value.documentNumber,
        entity_id: this.formContact.value.entityId
      };

      if (this.isEdit)
      {
        this.UpdateContact(contact);
      }
      else
      {
        this.CreateContact(contact);
      }
    }
    else
    {
      const errors = this.GetValidationErrors();
      Swal.fire({
        icon: 'warning',
        title: 'Antes de continuar con el proceso debes corregir los siguientes errores',
        text: errors.join('<br>'),
      });
    }
  }

  UpdateContact(contact: ContactRequest): void
  {
    this.contactService.UpdateContact(this.id, contact).subscribe({
      next: (data) => {
        Swal.fire({
          icon: 'success',
          title: 'Exito',
          text: 'Se ha actualizado con exito el contacto'
        });
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  GetAllEntities():void
  {
    this.entityService.IndexEntity().subscribe({
      next: (data) => {
        this.entities = data;
      },
      error: (error) => {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  CreateContact(contact: ContactRequest): void
  {
    this.contactService.CreateContact(contact).subscribe({
      next: (data) => {
        Swal.fire({
          icon: 'success',
          title: 'Exito',
          text: 'Se ha creado con exito el contacto'
        });
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  CloseModal()
  {
    this.dialogRef.close(true);
  }

  GetValidationErrors():string[]
  {
    const errors: string[] = [];

    Object.keys(this.formContact.controls).forEach((field) => {

      const controlErrors = this.formContact.get(field)?.errors;

      if (controlErrors)
      {
        Object.keys(controlErrors).forEach((fieldError) => {

          switch (fieldError)
          {
            case 'required':
              errors.push(`el campo ${field} es obligatorio`);
              break;

            case 'maxLength':
              const requiredLength = controlErrors[fieldError].requiredLength;
              errors.push(`el campo ${field} no puede tener mas de ${requiredLength} caracteres`);
              break;

            case 'pattern':
              errors.push(`el campo ${field} debe ser numerico`);
              break;

            case 'email':
              errors.push(`el campo ${field} debe ser un email valido`);
              break;
          }
        });
      }
    });

    return errors;
  }

}
