import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { LoaderService } from "./loader.service";




@Injectable()
export class HttpService {


  constructor(
    private http: HttpClient,
    private loaderService: LoaderService
  ) {
  }

  get(url: string, options?: any): Observable<any> {

    this.showLoader();

    return this.http.get(this.getFullUrl(url), this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSuccess(res);
        }),
        catchError((error: any) => {
          this.onError(error);
          return this.onCatch(error);
        }),
        finalize(() => {
          this.onEnd();
        })
      );

  }

  post(url: string, body: any, options?: any): Observable<any> {
    this.showLoader();

    return this.http.post(this.getFullUrl(url), body, this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSuccess(res);
        }),
        catchError((error: any) => {
          this.onError(error);
          return this.onCatch(error);
        }),
        finalize(() => {
          this.onEnd();
        })
      );
  }

  put(url: string, body: any, options?: any): Observable<any> {
    this.showLoader();

    return this.http.put(this.getFullUrl(url), body, this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSuccess(res);
        }),
        catchError((error: any) => {
          this.onError(error);
          return this.onCatch(error);
        }),
        finalize(() => {
          this.onEnd();
        })
      );
  }

  delete(url: string, options?: any): Observable<any> {
    this.showLoader();

    return this.http.delete(this.getFullUrl(url), this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSuccess(res);
        }),
        catchError((error: any) => {
          this.onError(error);
          return this.onCatch(error);
        }),
        finalize(() => {
          this.onEnd();
        })
      );
  }

  private requestOptions(options?: any): any {

    if (options == null) {
      options = {};
    }

    if (options.headers == null) {
      options.headers = new HttpHeaders();
    }

    return options;
  }

  private getFullUrl(url: string): string {
    return url;
  }

  private onCatch(error: any): Observable<any> {
    return throwError(() => error);
  }

  private onSuccess(res: any): void {
    console.log('Request successful');
  }

  private onError(res: any): void {
    console.log('Error, status code: ' + res.status);
  }

  private onEnd(): void {
    this.hideLoader();
  }

  private showLoader(): void {
    console.log("SHOW LOADER..");
    this.loaderService.show();
  }

  private hideLoader(): void {
    console.log("HIDE LOADER..");
    this.loaderService.hide();
  }
}
