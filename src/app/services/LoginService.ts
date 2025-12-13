import { Injectable }              from '@angular/core';
import { HttpClient }          from '@angular/common/http';
import { Observable } from 'rxjs';
import {AppComponent} from "../app.component";
import {Login} from "../data/Login";
import {CourseBookComponent} from "../CourseBookComponent";
import {Headers} from '@angular/common/http';
import {Config} from "../data/Config";


@Injectable()
export class LoginService {

  private url;
  constructor (private http: HttpClient) {}

  performLogin(user:string,password:string): Observable<Login> {
    this.url = Config.SERVER+"Diklabu/api/v1/auth/login/";  // URL to web API
    console.log("LoginURL:"+this.url);
    var body = {benutzer: user,kennwort:password};
    return this.http.post(this.url,body)
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  setPin(pin:number,uid:string): Observable<Login> {
    this.url = Config.SERVER+"Diklabu/api/v1/auth/setpin/";  // URL to web API
    console.log("LoginURL:"+this.url);
    var body = {pin: pin,uid: uid};
    console.log(" Sende zum Server: "+JSON.stringify(body));
    return this.http.post(this.url,body)
      .pipe(map(this.extractData), catchError(this.handleError));
  }



  private extractData(res: any) {
    console.log("URL="+this.url);
    console.log("Receive Login: "+JSON.stringify(res));
    let body = res;
    return body;
  }

  private handleError(error: any) {
    // In a real world app, you might use a remote logging infrastructure
    let errMsg: string;
    if (error.error instanceof ErrorEvent) {
      errMsg = `Error: ${error.error.message}`;
    } else {
      errMsg = `Error Code: ${error.status}
Message: ${error.message}`;
    } else {
      errMsg = error.message ? error.message : error.toString();
    }
    console.error(errMsg);
    return throwError(() => new Error(errMsg));
  }

  performLogout(user:string,password:string): Observable<Login>  {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/auth/logout/";  // URL to web API
    console.log("LooutURL:"+this.url);
    var body = {benutzer: user,kennwort:password};
    return this.http.post(this.url,body,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }
}
