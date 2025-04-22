import { Injectable } from '@angular/core';
import {
    HttpEvent,
    HttpInterceptor,
    HttpHandler,
    HttpRequest,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastService } from '../services/toast.service'; // Adjust the path as needed

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
    constructor(private toast: ToastService) { }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(
            catchError((error: HttpErrorResponse) => {
                let message = 'An unexpected error occurred.';

                if (error.error instanceof ErrorEvent) {
                    // client-side error
                    message = `Client error: ${error.error.message}`;
                } else {
                    // server-side error
                    switch (error.status) {
                        case 400:
                            message = error.error?.message || 'Bad Request.';
                            break;
                        case 401:
                            message = 'Unauthorized. Please login again.';
                            break;
                        case 403:
                            message = 'Access denied.';
                            break;
                        case 404:
                            message = 'Resource not found.';
                            break;
                        case 500:
                            message = 'Server error. Please try again later.';
                            break;
                        case 0:
                            if (error.status === 0) {
                                if (error.message.includes('Http failure response')) {
                                    message = 'Cannot connect to the server. Please try again later.';
                                } else {
                                    message = 'No Internet connection.';
                                }
                            }
                            break;
                        default:
                            message = `Error ${error.status}: ${error.statusText}`;
                    }
                }

                this.toast.error(message);
                return throwError(() => error);
            })
        );
    }
}
