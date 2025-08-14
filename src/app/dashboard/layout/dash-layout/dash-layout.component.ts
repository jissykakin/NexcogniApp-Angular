import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardSidebarComponent } from '@app/dashboard/components/dashboard-sidebar/dashboard-sidebar.component';


@Component({
  selector: 'dash-layout',
  imports: [RouterOutlet, DashboardSidebarComponent],
  templateUrl: './dash-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashLayoutComponent { }
