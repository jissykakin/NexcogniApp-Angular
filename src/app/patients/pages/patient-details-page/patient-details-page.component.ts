import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '@app/patients/services/patient.service';
import { map } from 'rxjs';
import { PatientFormComponent } from "@app/patients/components/patient-form/patient-form.component";

@Component({
  selector: 'app-patient-details-page',
  imports: [PatientFormComponent],
  templateUrl: './patient-details-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientDetailsPageComponent {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  patientService = inject(PatientService);

  patientId = toSignal(
    this.activatedRoute.params.pipe(map((params) => params['id']))
  );

  patientResource = rxResource({
    request: () => ({ id: this.patientId() }),
    loader: ({ request }) => {
      return this.patientService.getPatientById(request.id);
    },
  });


}
