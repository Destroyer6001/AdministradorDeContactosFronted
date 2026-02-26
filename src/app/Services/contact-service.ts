import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, map, throwError, pipe} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {ApiResponse} from '../Models/api-response';
import {Contact} from '../Models/contact';
import {ContactsDetails} from '../Models/contacts-details';
import {ContactRequest} from '../Models/contact-request';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private apiUrl : string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  CreateContact(contact: ContactRequest): Observable<Contact>
  {
    return this.http.post<ApiResponse<Contact>>(`${this.apiUrl}/contacts`, contact).pipe(
      map((res) => {

        if (!res.success) {
          throw Error(res.message);
        }
        return res.data;
      }),
      catchError(this.handlerError)
    );
  }

  IndexContact(): Observable<ContactsDetails[]>
  {
    return this.http.get<ApiResponse<ContactsDetails[]>>(`${this.apiUrl}/contacts`).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }
        console.log(res.data);
        return res.data;
      }),
      catchError (this.handlerError)
    );
  }

  GetById(id: number): Observable<Contact>
  {
    return this.http.get<ApiResponse<Contact>>(`${this.apiUrl}/contacts/${id}`).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError (this.handlerError)
    )
  }

  UpdateContact(id: number, contact: ContactRequest): Observable<Contact>
  {
    return this.http.put<ApiResponse<Contact>>(`${this.apiUrl}/contacts/${id}`, contact).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handlerError)
    )
  }

  DeleteContact(id: number): Observable<null>
  {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/contacts/${id}`).pipe(
      map((res) => {

        if (!res.success)
        {
          throw Error(res.message);
        }

        return res.data;
      }),
      catchError(this.handlerError)
    )
  }

  private handlerError(error: HttpErrorResponse)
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

    return throwError(() => new Error(errorMsg));
  }
}
