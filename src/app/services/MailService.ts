import {Inject, Injectable} from "@angular/core";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {CourseBookComponent} from "../CourseBookComponent";
import {AppComponent} from "../app.component";
import {MailObject} from "../data/MailObject";
import {Config} from "../data/Config";
import {DOCUMENT} from "@angular/common";
import {HttpService} from "../loader/HttpService";
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class MailService {
  private url;
  constructor (private http: HttpService) {
  }

  private extractData(res: any) {
    try {
      console.log("Receive Mail Servlet: " + JSON.stringify(res));
      let body = res;
      return body;
    }
    catch(e) {
      console.log("Antwort vom Mail Servlet ist kein JSON");
      return "";
    }
  }

  private handleError(error: any) {
    // In a real world app, you might use a remote logging infrastructure
    let errMsg: string;
    if (error.error instanceof ErrorEvent) {
      errMsg = `Error: ${error.error.message}`;
    } else {
      errMsg = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errMsg);
    return throwError(() => new Error(errMsg));
  }

  sendMail(mail:MailObject) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/x-www-form-urlencoded;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/MailServlet";  // URL to web API

    console.log("body="+mail.getBody());
    return this.http.post(this.url,mail.getBody(),{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }


  getTemplate(s: string, url:string) {
    url = Config.SERVER+s;  // URL to web API
    return this.http.get(url)
      .pipe(map(res => {return res;}), catchError(this.handleError));
  }
}
