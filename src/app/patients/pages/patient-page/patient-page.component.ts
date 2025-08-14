import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PatientTableComponent } from '@app/patients/components/patient-table/patient-table.component';
import { PatientService } from '../../services/patient.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'patient-page',
  imports: [PatientTableComponent, RouterLink],
  templateUrl: './patient-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientPageComponent {
  patientService = inject(PatientService)

  patientResource = rxResource({
    loader: () => {
      return this.patientService.getPatients({
          dni : '',
          name : '',
          page : 0,
          size : 10,
          sortBy: '',
          sortDirection : '',
      });
  }})

}
