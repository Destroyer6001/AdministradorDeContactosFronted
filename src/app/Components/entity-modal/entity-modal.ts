import { Component, inject } from '@angular/core';
import {MatDialogRef, MatDialogModule, MAT_DIALOG_DATA} from '@angular/material/dialog';
import {FormBuilder, Validators, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {EntityRequest} from '../../Models/entity-request';
import {EntitiesService} from '../../Services/entities-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-entity-modal',
  imports: [
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
  ],
  templateUrl: './entity-modal.html',
  styleUrl: './entity-modal.css',
})
export class EntityModal {

  entityForm: FormGroup;
  messageError: string = '';
  isEdit: boolean = false;
  title: string = 'Crear';
  data = inject<any>(MAT_DIALOG_DATA);
  id: number = 0;

  constructor(public dialogRef: MatDialogRef<EntityModal>, private entityService: EntitiesService, private fb: FormBuilder )
  {
    this.entityForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(100)]],
    })
    this.id = this.data.id;
  }

  ngOnInit(): void
  {
    if (this.id != 0)
    {
      this.isEdit = true;
      this.title = 'Editar';
      this.GetEntityById();
    }
  }

  GetEntityById()
  {
    this.entityService.GetByIdEntity(this.id).subscribe({
      next: (data) =>
      {
        this.entityForm.setValue({
          name: data.name,
          description: data.description,
        });
      },
      error: (error) =>
      {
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
    if (this.entityForm.valid)
    {
      const entity: EntityRequest = {
        name: this.entityForm.value.name,
        description: this.entityForm.value.description,
      };

      if (this.isEdit)
      {
        this.UpdateEntity(entity);
      }
      else
      {
        this.CreateEntity(entity);
      }
    }
    else
    {
      const errors = this.GetValidationErrors();
      Swal.fire({
        icon: 'warning',
        title: 'Antes de continuar con el guardado de la informacion debes corregir los siguientes errores',
        text: errors.join('<br>')
      });
    }
  }

  UpdateEntity(entity:EntityRequest)
  {
    this.entityService.UpdateEntity(this.id, entity).subscribe({
      next: (data) =>
      {
        Swal.fire({
          icon: 'success',
          title: 'Exito',
          text: 'Se ha actualizado con exito la informacion de la entidad'
        });
        this.dialogRef.close(true);
      },
      error: (error) =>
      {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  CreateEntity(entity:EntityRequest)
  {
    this.entityService.CreateEntity(entity).subscribe({
      next: (data) =>
      {
        Swal.fire({
          icon: 'success',
          title: 'Exito',
          text: 'Se ha creado con exito la entidad',
        });
        this.dialogRef.close(true);
      },
      error: (error) =>
      {
        this.messageError = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Ha ocurrido un error',
          text: this.messageError,
        });
      }
    });
  }

  CloseDialog():void
  {
    this.dialogRef.close(false);
  }

  GetValidationErrors(): string[]
  {
    const errors: string[] = [];

    Object.keys(this.entityForm).forEach((field) => {
      const controlErrors = this.entityForm.get(field)?.errors;

      if (controlErrors)
      {
        Object.keys(controlErrors).forEach(fieldError => {

          switch (fieldError)
          {
            case 'required':
              errors.push(`El campo ${field} es obligatorio`);
              break;

            case 'maxLength':
              const requiredLength = controlErrors[fieldError].requiredLength;
              errors.push(`El campo ${field} no debe tener mas de ${requiredLength} caracteres`);
              break;
          }
        })
      }
    });
    return errors;
  }
}
