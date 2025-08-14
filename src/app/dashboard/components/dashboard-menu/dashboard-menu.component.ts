import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@app/auth/services/auth.service';

@Component({
  selector: 'dashboard-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './dashboard-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardMenuComponent {
    authService = inject(AuthService);

    user = computed(() => this.authService.user());
 }
