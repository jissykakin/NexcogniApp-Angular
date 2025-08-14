import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { PatientImagePipe } from '../../pipes/patient-image.pipe';
import { RouterLink } from '@angular/router';
import { Patient } from '@app/patients/interfaces/patient';

@Component({
  selector: 'patient-table',
  imports: [PatientImagePipe, RouterLink],
  templateUrl: './patient-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientTableComponent {

    patients = input.required<Patient[]>();

 }
