import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, map, throwError, pipe } from 'rxjs';
import {catchError} from 'rxjs/operators';
import {ApiResponse} from '../Models/api-response';
import {Entity} from '../Models/entity';
import {DeleteEntities} from '../Models/delete-entities';
import {EntityRequest} from '../Models/entity-request';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EntitiesService {

  private apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

  CreateEntity(entity: EntityRequest): Observable<Entity>
  {
    return this.http.post<ApiResponse<Entity>>(`${this.apiUrl}/entities`, entity).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handleError)
    )
  }

  IndexEntity(): Observable<Entity[]>
  {
    return this.http.get<ApiResponse<Entity[]>>(`${this.apiUrl}/entities`).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handleError)
    )
  }

  GetByIdEntity(id: number): Observable<Entity>
  {
    return this.http.get<ApiResponse<Entity>>(`${this.apiUrl}/entities/${id}`).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handleError)
    )
  }

  UpdateEntity(id: number, entity: EntityRequest): Observable<Entity>
  {
    return this.http.put<ApiResponse<Entity>>(`${this.apiUrl}/entities/${id}`, entity).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handleError)
    )
  }

  DeleteAll(entities: DeleteEntities): Observable<null>
  {
    return this.http.post<ApiResponse<null>>(`${this.apiUrl}/entities/deleteAll`, entities).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handleError)
    )
  }

  private handleError(error: HttpErrorResponse)
  {
    let errorMsg = "Error desconocido";

    if (error.error instanceof ErrorEvent)
    {
      errorMsg = `Error de cliente: ${error.error.message}`;
    }
    else if (!error.error)
    {
      errorMsg = error.message;
    }
    else
    {
      if (typeof error.error === 'string')
      {
        try
        {
          const parsed = JSON.parse(error.error);
          errorMsg = parsed.message;
        }
        catch
        {
          errorMsg = error.error;
        }
      }
    }

    return throwError(()=> new Error(errorMsg));
  }
}
