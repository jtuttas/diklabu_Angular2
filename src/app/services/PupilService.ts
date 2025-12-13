import { Injectable }              from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import {AppComponent} from "../app.component";
import {CourseBookComponent} from "../CourseBookComponent";
import {Pupil} from "../data/Pupil";
import {Company} from "../data/Company";
import {Config} from "../data/Config";
import {HttpService} from "../loader/HttpService";
import {Anwesenheitseintrag} from "../data/Anwesenheitseintrag";
import {Course} from "../data/Course";
import {CourseBook} from "../data/CourseBook";

@Injectable()
export class PupilService {

  private url;
  constructor (private http: HttpService) {}

  getPupils(id:number): Observable<Pupil[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/member/"+id;  // URL to web API
    console.log("get pupils URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getAllPupils(): Observable<Pupil[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/schueler/";  // URL to web API
    console.log("get pupils URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getCompanies(kname:string): Observable<Company[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/betriebe/"+kname;  // URL to web API
    console.log("get companies URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  setPupil(pupil:Pupil) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/schueler/verwaltung/"+pupil.id;  // URL to web API
    console.log("URL="+this.url);
    var header;
    if (pupil.GEBDAT) {
      header = {
        ABGANG: pupil.ABGANG,
        EMAIL: pupil.EMAIL,
        NNAME: pupil.NNAME,
        VNAME: pupil.VNAME,
        GEBDAT: CourseBook.toSQLString(pupil.GEBDAT)
      };
    }
    else {
      header = {
        ABGANG: pupil.ABGANG,
        EMAIL: pupil.EMAIL,
        NNAME: pupil.NNAME,
        VNAME: pupil.VNAME,
      }
    }
    console.log("Sende zum Server: "+JSON.stringify(header));
    return this.http.post(this.url,header,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  downloadPortfolio(id:number): Observable<Blob> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/schueler/portfolio/"+id;  // URL to web API
    console.log("URL="+this.url);
    return this.http.get(this.url,{headers: headers, responseType: 'blob' as 'json'})
      .pipe(map(res => res as Blob), catchError(this.handleError))
  }


  newPupil(pupil:Pupil) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/schueler/admin/";  // URL to web API
    console.log("URL="+this.url);
    var header;
    header = {
      ABGANG: pupil.ABGANG,
      EMAIL: pupil.EMAIL,
      NNAME: pupil.NNAME,
      VNAME: pupil.VNAME,
      GEBDAT: CourseBook.toSQLString(pupil.GEBDAT)
    };
    console.log("Sende zum Server: "+JSON.stringify(header));
    return this.http.post(this.url,header,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  addPupilToCourse(pupil:Pupil,course:Course) {
    console.log("Add Pupil: "+JSON.stringify(pupil)+ " to course "+JSON.stringify(course));
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/klasse/verwaltung/add/";  // URL to web API
    console.log("URL="+this.url);
    var body = {ID_SCHUELER: pupil.id, ID_KLASSE:course.id};
    return this.http.post(this.url,body,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  removePupilFromCourse(pupil:Pupil,course:Course) {
    console.log("Remove Pupil: "+JSON.stringify(pupil)+ " to course "+JSON.stringify(course));
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/klasse/verwaltung/"+pupil.id+"/"+course.id;  // URL to web API
    console.log("URL="+this.url);
    return this.http.delete(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }


  private extractData(res: any) {
    console.log("URL="+this.url);
    console.log("Receive Pupils: "+JSON.stringify(res));
    let body = res;
    return body;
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
