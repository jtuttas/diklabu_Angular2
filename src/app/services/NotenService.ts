import {Injectable} from "@angular/core";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {CourseBookComponent} from "../CourseBookComponent";
import {Config} from "../data/Config";
import {Grade} from "../data/Grades";
import {HttpService} from "../loader/HttpService";
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class NotenService {

  private url:string;

  constructor(private http: HttpService) {
  }

  getCurrentYear() {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/schuljahr";  // URL to web API
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getGrades(kname:string,idSchuljahr:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/noten/"+kname+"/"+idSchuljahr;  // URL to web API
    console.log("get Grades  URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  setGrade(grade:Grade,idCourse:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/noten/"+idCourse;  // URL to web API
    console.log("get Grades  URL="+this.url);
    return this.http.post(this.url,JSON.stringify(grade),{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  deleteGrade(grade:Grade) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/noten/"+grade.ID_LERNFELD+"/"+grade.ID_SCHUELER;  // URL to web API
    console.log("get Grades  URL="+this.url);
    return this.http.delete(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  private extractData(res: any) {
    console.log("URL="+this.url);
    console.log("Receive Data: "+JSON.stringify(res));
    let body = res;
    return body;
  }

  private extractPlainData(res: any) {
    return res;
  }

  private handleError(error: any) {
    let errMsg: string;
    if (error.error instanceof ErrorEvent) {
      errMsg = `Error: ${error.error.message}`;
    } else {
      errMsg = `Error Code: ${error.status}
Message: ${error.message}`;
    }
    console.error(errMsg);
    return throwError(() => new Error(errMsg));
  }
}
