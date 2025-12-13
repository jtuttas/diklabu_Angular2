import {Injectable} from "@angular/core";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable, throwError} from "rxjs";
import {map, catchError} from "rxjs/operators";
import {CourseBookComponent} from "../CourseBookComponent";
import {AppComponent} from "../app.component";
import {Config} from "../data/Config";
import {DokuComponent} from "../DokuComponent";

@Injectable()
export class CourseService {

  private url;
  public anzahl=0;

  constructor(private http: HttpClient) {
  }



  getStundenplan(kname:string) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/noauth/plan/stundenplan/"+kname;  // URL to web API
    console.log("get stundenplan URL="+this.url);
    return this.http.get(this.url,{headers: headers, responseType: 'text'})
      .pipe(
        map(this.extractPlainData),
        catchError(this.handleError)
      );
  }

  getVertretungsplan(kname:string) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/noauth/plan/vertertungsplan/"+kname;  // URL to web API
    console.log("get Vertretungsplan  URL="+this.url);
    return this.http.get(this.url,{headers: headers, responseType: 'text'})
      .pipe(
        map(this.extractPlainData),
        catchError(this.handleError)
      );
  }

  getPortfolio(idKlasse:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/portfolio/"+idKlasse;  // URL to web API
    console.log("get Portfolio  URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
  }

  getCourseInfo(idKlasse:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/details/"+idKlasse;  // URL to web API
    console.log("get CourseInfo  URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
  }

  getCompanies(kname:string) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/betriebe/"+kname;  // URL to web API
    console.log("get Companies  URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
  }

  getCoursePictures(kname:string,height:number) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/"+kname+"/bilder64/"+height;  // URL to web API
    console.log("get CoursePictures  URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
  }

  getCourses() {
    this.url = Config.SERVER + "Diklabu/api/v1/noauth/klassen";
    console.log("get Courses  URL="+this.url);
    return this.http.get(this.url)
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
  }

  setCourseInfo(idKlasse:number,notiz:string) {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/details/"+idKlasse;  // URL to web API
    console.log("set CourseInfo  URL="+this.url);
    var body={"NOTIZ":notiz};
    return this.http.post(this.url,JSON.stringify(body),{headers: headers})
      .pipe(
        map(this.extractData),
        catchError(this.handleError)
      );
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

  private handleError (error: any) {
    let errMsg: string;
    if (error.error instanceof ErrorEvent) {
      errMsg = `Error: ${error.error.message}`;
    } else {
      errMsg = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errMsg);
    return throwError(() => new Error(errMsg));
  }
}
