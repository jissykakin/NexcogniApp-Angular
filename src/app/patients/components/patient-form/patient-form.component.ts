import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PatientImagePipe } from '@app/patients/pipes/patient-image.pipe';
import { PatientService } from '@app/patients/services/patient.service';
import { Patient } from './../../interfaces/patient';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'patient-form',
  imports: [ReactiveFormsModule, PatientImagePipe],
  templateUrl: './patient-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientFormComponent implements OnInit {
  patient = input.required<Patient>();

  router = inject(Router);
  fb = inject(FormBuilder);

  patientService = inject(PatientService);
  wasSaved = signal(false);

  patientForm = this.fb.group({
    dni: [0, Validators.required],
    name: ['', Validators.required],
    diagnosis: ['', Validators.required],
    age: [0, [Validators.required, Validators.min(0)]],
    email: [0, [Validators.required, Validators.email]]
  });

  ngOnInit(): void {
    this.setFormValue(this.patient());
  }

  setFormValue(formLike: Partial<Patient>) {
    this.patientForm.reset(this.patient() as any);
  }

  async onSubmit() {
    const isValid = this.patientForm.valid;
    this.patientForm.markAllAsTouched();

    if (!isValid) return;
    const formValue = this.patientForm.value;

    const patientValues: Partial<Patient> = {
      ...(formValue as any)
    };

    console.log("valore del formulario ",formValue);
    console.log("Paciente ",patientValues);

    if (this.patient().idPatient === 'new') {
      // Crear producto
      const patient = await firstValueFrom(
        this.patientService.createPatient(patientValues)
      );

      this.router.navigate(['/dashboard/patients', patient.idPatient]);
    } else {
      await firstValueFrom(
        this.patientService.updatePatient(
          this.patient().idPatient,
          patientValues
        )
      );
    }

    this.wasSaved.set(true);
    setTimeout(() => {
      this.wasSaved.set(false);
    }, 3000);
  }



}
