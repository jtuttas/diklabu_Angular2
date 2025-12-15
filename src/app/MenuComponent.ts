import {Component, Input} from "@angular/core";
import {MenuItem} from "primeng/api";
import {CourseBookComponent} from "./CourseBookComponent";
import {LoginService} from "./services/LoginService";
import {ActivatedRoute, Router} from "@angular/router";
import {MessageService} from "primeng/api";
import {CourseSelectComponent} from "./CourseSelectComponent";
import {Config} from "./data/Config";

@Component({
  selector: 'menu',
  styles: ['.my {text-align: left;} .topleft { position: absolute; left:4px;top:4px;}'],
  template: '<div class="topleft"><p-tieredMenu #menu popup="popup" [model]="items" class="my"></p-tieredMenu>\n' +
  '<button type="button" pButton icon="fa fa-list" label="Menu" (click)="menu.toggle($event)"></button></div>'
})
export class MenuComponent {

  items: MenuItem[];

  constructor(private loginService: LoginService, private router: Router, private messageService: MessageService,private route: ActivatedRoute) {

  }

  ngOnInit() {
    if (CourseBookComponent.courseBook.role=="Verwaltung" || CourseBookComponent.courseBook.role=="Admin" || Config.debug) {
      this.items = [
        {label: 'Verlauf', icon: 'fa fa-flash', command: event2 => this.showVerlauf(event2)},
        {
          label: 'Anwesenheit', icon: 'fa fa-check',
          items: [
            {label: 'Übersicht', icon: 'fa fa-table', command: event2 => this.showAnwesenheit(event2)},
            {label: 'heute', icon: 'fa fa-user-plus', command: event2 => this.showTodayAnwesenheit(event2)}
          ]
        },
        {label: 'Fehlzeiten', icon: 'fa fa-hotel', command: event2 => this.showFehlzeiten(event2)},
        {label: 'Klasse/Betriebe', icon: 'fa fa-info-circle', command: event2 => this.showBetriebe(event2)},
       // {label: 'Noten', icon: 'fa fa-graduation-cap', command: event2 => this.showGrades(event2)},
       // {label: 'Portfolio', icon: 'fa fa-certificate', command: event2 => this.showPortfolio(event2)},
        {
          label: 'Verwaltung', icon: 'fa fa-eye',
          items: [
            {label: 'Schülerzugehörigkeit', icon: 'fa fa-table', command: event2 => this.showZugehoerigkeit(event2)},
            {label: 'Lehrerzugehörigkeit', icon: 'fa fa-book', command: event2 => this.showLehrerZugehoerigkeit(event2)},
          ]
        },
        {label: 'Logout', icon: 'fa fa-times', command: event2 => this.logout(event2)}
      ];

    }
    else {
      this.items = [
        {label: 'Verlauf', icon: 'fa fa-flash', command: event2 => this.showVerlauf(event2)},
        {
          label: 'Anwesenheit', icon: 'fa fa-check',
          items: [
            {label: 'Übersicht', icon: 'fa fa-table', command: event2 => this.showAnwesenheit(event2)},
            {label: 'heute', icon: 'fa fa-user-plus', command: event2 => this.showTodayAnwesenheit(event2)}
          ]
        },
        {label: 'Fehlzeiten', icon: 'fa fa-hotel', command: event2 => this.showFehlzeiten(event2)},
        {label: 'Klasse/Betriebe', icon: 'fa fa-info-circle', command: event2 => this.showBetriebe(event2)},
        {label: 'Noten', icon: 'fa fa-graduation-cap', command: event2 => this.showGrades(event2)},
        {label: 'Logout', icon: 'fa fa-times', command: event2 => this.logout(event2)}
      ];
    }
  }

  showVerlauf(e) {
    console.log("show Verlauf");
    this.router.navigate(['/diklabu', { outlets: { sub: 'verlauf' } }]);
  }
  showZugehoerigkeit(e) {
    console.log("show Zugehörigkeit");
    this.router.navigate(['/diklabu', { outlets: { sub: 'zugehoerigkeit' } }]);
  }
  showLehrerZugehoerigkeit(e) {
    console.log("show Lehrer Zugehörigkeit");
    this.router.navigate(['/diklabu', { outlets: { sub: 'lzugehoerigkeit' } }]);
  }
  showAnwesenheit(e) {
    console.log("show Anwesenheit");
    this.router.navigate(['/diklabu', { outlets: { sub: 'anwesenheit' } }]);
  }
  showFehlzeiten(e) {
    console.log("show Fehlzeiten");
    this.router.navigate(['/diklabu', { outlets: { sub: 'fehlzeiten' } }]);
  }
  showPortfolio(e) {
    console.log("show Portfolio");
    this.router.navigate(['/diklabu', { outlets: { sub: 'portfolio' } }]);
  }
  showGrades(e) {
    console.log("show Noten");
    this.router.navigate(['/diklabu', { outlets: { sub: 'noten' } }]);
  }
  showTodayAnwesenheit(e) {
    console.log("show Today Anwesenheit");
    this.router.navigate(['/diklabu', { outlets: { sub: 'todayanwesenheit' } }]);
  }
  showBetriebe(e) {
    console.log("show Betriebe");
    this.router.navigate(['/diklabu', { outlets: { sub: 'betriebe' } }]);
  }

  logout(e) {
    console.log("logout");
    this.loginService.performLogout(CourseBookComponent.courseBook.username, CourseBookComponent.courseBook.password).subscribe(
      data => {
        delete CourseBookComponent.courseBook.auth_token;
        delete CourseBookComponent.courseBook.username;
        delete CourseBookComponent.courseBook.password;
        delete CourseBookComponent.courseBook.role;
        let link = ['/login'];
        this.router.navigate(link);
      },
      err => {
        console.log("got Error:" + err);
        this.messageService.add({severity: 'error', summary: 'Fehler', detail: 'Logout Fehler!'});
      }
    )
  }
}
