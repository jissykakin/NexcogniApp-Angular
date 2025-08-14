import { Routes } from "@angular/router";
import { DashLayoutComponent } from "./layout/dash-layout/dash-layout.component";
import { DashHomePageComponent } from "./pages/dash-home-page/dash-home-page.component";
import { GamePageComponent } from "@app/games/pages/game-page/game-page.component";
import { RegisterPageComponent } from "@app/auth/pages/register-page/register-page.component";
import { ProfessionalPageComponent } from "@app/professionals/pages/professional-page/professional-page.component";
import { PatientPageComponent } from "@app/patients/pages/patient-page/patient-page.component";
import { AuthGuard } from "@app/auth/guards/auth.guard";
import { PatientDetailsPageComponent } from "@app/patients/pages/patient-details-page/patient-details-page.component";



export  const dashboardRoutes: Routes = [
  {
    path: '',
    component: DashLayoutComponent,
    canMatch: [AuthGuard],
    children: [
      {
        path: 'professionals',
        component: ProfessionalPageComponent
      },
      {
        path: 'patients',
        component: PatientPageComponent,
      },
      {
        path: 'patients/:id',
        component: PatientDetailsPageComponent,
      },
      {
        path: 'games',
        component: GamePageComponent,
      },
      {
        path: 'home',
        component: DashHomePageComponent,
      },
      {
        path: '**',
        redirectTo: 'home',
      },
    ],
  },
];

export default dashboardRoutes;
