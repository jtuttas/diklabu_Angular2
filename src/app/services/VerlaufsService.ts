import {Injectable} from "@angular/core";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {Verlauf} from "../data/Verlauf";
import {CourseBookComponent} from "../CourseBookComponent";
import {AppComponent} from "../app.component";
import {CourseBook} from "../data/CourseBook";
import {Config} from "../data/Config";
import {HttpService} from "../loader/HttpService";
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class VerlaufsService {

  private url;

  constructor(private http: HttpService) {
  }

  getVerlauf(): Observable<Verlauf[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER + "/Diklabu/api/v1/verlauf/" + CourseBookComponent.courseBook.course.KNAME + "/" + CourseBook.toSQLString(CourseBookComponent.courseBook.fromDate) + "/" + CourseBook.toSQLString(CourseBookComponent.courseBook.toDate);
    console.log("URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  deleteVerlauf(v: Verlauf): Observable<Verlauf[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER + "/Diklabu/api/v1/verlauf/" + v.ID
    console.log("URL="+this.url);
    return this.http.delete(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }


  private extractData(res: any) {
    console.log("Receive Verlauf: "+JSON.stringify(res));
    let body = res;
    return body;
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

  newVerlauf(v: Verlauf) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+ 'Diklabu/api/v1/verlauf/'
    console.log("URL="+this.url);
    return this.http.post(this.url,JSON.stringify(v),{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }
}
