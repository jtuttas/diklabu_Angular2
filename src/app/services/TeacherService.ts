import { Injectable }              from '@angular/core';
import { HttpClient, HttpHeaders }          from '@angular/common/http';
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
import {Teacher} from "../data/Teacher";

@Injectable()
export class TeacherService {

  private url;
  constructor (private http: HttpService) {}

  getTeachers(): Observable<Teacher[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/lehrer/";  // URL to web API
    console.log("get Teacher URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  getCoursesOfTeacher(tid:String): Observable<Course[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/klassenlehrer/"+tid+"/false";  // URL to web API
    console.log("get Teacher URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }


  getTeachersOfCourse(course:Course): Observable<Teacher[]> {
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");

    this.url = Config.SERVER+"Diklabu/api/v1/klasse/lehrer/"+course.id;  // URL to web API
    console.log("get Teacher URL="+this.url);
    return this.http.get(this.url,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  addTeacherToCourse(teacher:Teacher,course:Course) {
    console.log("Add Teacher: "+JSON.stringify(teacher)+ " to course "+JSON.stringify(course));
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/klasse/verwaltung/lehrer/add/";  // URL to web API
    console.log("URL="+this.url);
    var body = {ID_LEHRER: teacher.id, ID_KLASSE:course.id};
    return this.http.post(this.url,body,{headers: headers})
      .pipe(map(this.extractData), catchError(this.handleError));
  }

  removeTeacherFromCourse(teacher:Teacher,course:Course) {
    console.log("Remove Teacher: "+JSON.stringify(teacher)+ " to course "+JSON.stringify(course));
    var headers = new HttpHeaders();
    headers = headers = headers.append("auth_token", ""+CourseBookComponent.courseBook.auth_token);
    headers = headers = headers.append("Content-Type","application/json;  charset=UTF-8");
    this.url = Config.SERVER+"Diklabu/api/v1/klasse/verwaltung/lehrer/"+teacher.id+"/"+course.id;  // URL to web API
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
