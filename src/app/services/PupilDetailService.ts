import {Injectable} from "@angular/core";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {CourseBookComponent} from "../CourseBookComponent";
import {AppComponent} from "../app.component";
import {Config} from "../data/Config";
import {PupilDetails} from "../data/PupilDetails";
import {HttpService} from "../loader/HttpService";
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class PupilDetailService {
  private url;
  constructor (private http: HttpService) {
  }

  private extractData(res: any) {
      console.log("Receive Pupil Details: " + JSON.stringify(res));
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

  getSPupilDetails(id:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/x-www-form-urlencoded;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/sauth/"+id;  // URL to web API
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getSPupilImage(id:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/x-www-form-urlencoded;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/sauth/bild64/"+id;  // URL to web API
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getPupilDetails(id:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/x-www-form-urlencoded;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/schueler/"+id;  // URL to web API
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getPupilImage(id:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/x-www-form-urlencoded;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/schueler/bild64/"+id;  // URL to web API
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  setInfo(id, bem) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json; charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/schueler/"+id;  // URL to web API
    var body={id: id,info: bem};
    return this.http.post(this.url,JSON.stringify(body),{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }
}
