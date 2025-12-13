import {Injectable} from "@angular/core";
import {Subject, Observable} from "rxjs";
import {CourseBook} from "../data/CourseBook";

@Injectable()
export class SharedService {

  private subject = new Subject<CourseBook>();

  courseBookChanged(message: CourseBook) {
    this.subject.next(message);
  }


  getCoursebook(): Observable<any> {
    return this.subject.asObservable();
  }
}
