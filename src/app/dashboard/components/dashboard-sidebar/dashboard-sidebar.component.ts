import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DashboardMenuComponent } from '../dashboard-menu/dashboard-menu.component';

import { AuthService } from '@app/auth/services/auth.service';



@Component({
  selector: 'dashboard-sidebar',
  imports: [DashboardMenuComponent],
  templateUrl: './dashboard-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSidebarComponent {
  authService = inject(AuthService);

  user = computed(() => this.authService.user());
}
