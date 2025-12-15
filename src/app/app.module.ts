import { BrowserModule } from '@angular/platform-browser';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';

import {DatepickerComponent} from './DatepickerComponent';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {CourseSelectComponent} from "./CourseSelectComponent";
import {DurationPickerComponent} from "./DurationPickerComponent";
import {HttpClientModule} from "@angular/common/http";
import {LFSelectComponent} from "./LFSelectComponent";
import {NewVerlaufComponent} from "./NewVerlaufComponent";
import {ListVerlaufComponent} from "./ListVerlaufComponent";
import 'hammerjs';



import {CourseBookComponent} from "./CourseBookComponent";
import {SharedService} from "./services/SharedService";
import {AnwesenheitsComponent} from "./AnwesenheitsComponent";
import {PupilService} from "./services/PupilService";
import {ButtonModule} from "primeng/button";
import {CalendarModule} from "primeng/calendar";
import {DataViewModule} from "primeng/dataview";
import {DialogModule} from "primeng/dialog";
import {FileUploadModule} from "primeng/fileupload";
import {ToastModule} from "primeng/toast";
import {InputSwitchModule} from "primeng/inputswitch";
import {InputTextareaModule} from "primeng/inputtextarea";
import {InputTextModule} from "primeng/inputtext";
import {MenuModule} from "primeng/menu";
import {OrderListModule} from "primeng/orderlist";
import {PanelModule} from "primeng/panel";
import {PasswordModule} from "primeng/password";
import {PickListModule} from "primeng/picklist";
import {ProgressSpinnerModule} from "primeng/progressspinner";
import {SplitButtonModule} from "primeng/splitbutton";
import {TieredMenuModule} from "primeng/tieredmenu";
import {TooltipModule} from "primeng/tooltip";
import {DropdownModule} from "primeng/dropdown";
import {TableModule} from "primeng/table";

import {AnwesenheitsService} from "./services/AnwesenheitsService";
import {LoginComponent} from "./LoginComponent";
import {LoginService} from "./services/LoginService";
import {routing} from "./Routing";
import {diklabuComponent} from "./diklabuComponent";
import {AuthenticationGuard} from "./authentication.guard";

import {VerlaufsService} from "./services/VerlaufsService";
import {MailService} from "./services/MailService";
import {MailDialog} from "./MailDialog";
import {PupilDetailService} from "./services/PupilDetailService";
import {PupilDetailDialog} from "./PupilDetailDialog";
import {PupilImageComponent} from "./PupilImageComponent";
import {DokuComponent} from "./DokuComponent";
import {DokuService} from "./services/DokuService";
import {CourseService} from "./services/CourseService";
import {PlanDialog} from "./PlanDialog";
import {CourseInfoDialog} from "./CourseInfoDialog";
import {MenuComponent} from "./MenuComponent";
import {VerlaufComponent} from "./VerlaufComponent";
import {VerlaufDeleteDialog} from "./VerlaufDeleteDialog";
import {TodayAnwesenheitsComponente} from "./TodayAnwesenheitsComponente";
import {FehlzeitenComponent} from "./FehlzeitenComponent";
import {NotenComponent} from "./NotenComponent";
import {NotenService} from "./services/NotenService";
import {AnwesenheitsFilterComponent} from "./AnwesenheitsFilterComponent";
import {BetriebeComponent} from "./BetriebeComponent";
import {PupilLoginComponent} from "./PupilLoginComponent";
import {LoaderComponent} from "./loader/loader.component";
import {LoaderService} from "./loader/loader.service";
import {HttpService} from "./loader/HttpService";
import {KurszugehoerigkeitComponent} from "./KurszugehoerigkeitComponent";
import {PupilDetailEditDialog} from "./PupilDetailEditDialog";
import {LehrerzugehoerigkeitComponent} from "./LehrerzugehoerigkeitComponent";
import {TeacherService} from "./services/TeacherService";
import {PortfolioComponent} from "./PortfolioComponent";





@NgModule({
  declarations: [
    AppComponent, DatepickerComponent, CourseSelectComponent, DurationPickerComponent, LFSelectComponent, NewVerlaufComponent
    , ListVerlaufComponent,   CourseBookComponent, AnwesenheitsComponent, LoginComponent,
    diklabuComponent,  MailDialog, PupilDetailDialog, PupilImageComponent, DokuComponent, PlanDialog,MenuComponent,
    CourseInfoDialog, VerlaufComponent, VerlaufDeleteDialog, TodayAnwesenheitsComponente,
    FehlzeitenComponent, NotenComponent, AnwesenheitsFilterComponent, BetriebeComponent,PupilLoginComponent,
    LoaderComponent, KurszugehoerigkeitComponent, PupilDetailEditDialog, LehrerzugehoerigkeitComponent, PortfolioComponent
  ],
  imports: [
    BrowserModule, 
    NgbModule, 
    FormsModule,
    BrowserAnimationsModule,
    HttpClientModule, 
    TableModule,
    ToastModule,
    routing, 
    DialogModule, 
    ButtonModule, 
    InputTextModule,
    InputTextareaModule, 
    FileUploadModule,
    SplitButtonModule,
    TooltipModule,
    MenuModule,
    PasswordModule, 
    CalendarModule, 
    DropdownModule,
    DataViewModule, 
    OrderListModule, 
    TieredMenuModule, 
    PanelModule, 
    ProgressSpinnerModule,
    PickListModule, 
    InputSwitchModule,
  ],
  exports: [

  ],
  providers: [
    SharedService,
    AppComponent, 
    PupilService, 
    AnwesenheitsService, 
    LoginService, 
    AuthenticationGuard, 
    VerlaufsService,
    MailService,  
    PupilDetailService, 
    DokuService, 
    CourseService, 
    NotenService, 
    TeacherService,
    LoaderService,
    HttpService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
