import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Patient } from '../interfaces/patient';
import {  ParamsPatients, PatientResponse } from '../interfaces/patients-response';
import { Observable, of, tap } from 'rxjs';

const emptyPatient: Patient = {
  idPatient: 'new',
  dni: 0,
  name: '',
  age: 0,
  email: '',
  diagnosis: '',
  status: true,
  professionalId: '',
  professionalName: ''
};

const baseUrl = environment.baseUrl;

interface State {
  patients: Map<string, Patient>;
  loading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private http = inject(HttpClient);


  private patientsCache = new Map<string, PatientResponse>();
  private patientCache = new Map<string, Patient>();

  getPatients(options: ParamsPatients): Observable<PatientResponse>{

    const { dni='', name = '', page = 0, size = '10', sortBy = '', sortDirection='' } = options;

    const key = `${size}-${page}`;

    return this.http.get<PatientResponse>(`${baseUrl}/patients`, {
        params: {
          dni,
          name,
          page,
          size,
          sortBy,
          sortDirection,
        },
      })
      .pipe(
        tap((resp) => console.log(resp)),
        tap((resp) => this.patientsCache.set(key, resp))
      );
  }


  getPatientById(id: string): Observable<Patient> {
    if (id === 'new') {
      return of(emptyPatient);
    }

    if (this.patientCache.has(id)) {
      return of(this.patientCache.get(id)!);
    }

    return this.http
      .get<Patient>(`${baseUrl}/patients/${id}`)
      .pipe(tap((patient) => this.patientCache.set(id, patient)));
  }


  createPatient(
    patient: Partial<Patient>
  ): Observable<Patient> {
    return this.http
      .post<Patient>(`${baseUrl}/patients`, patient)
      .pipe(tap((patient) => this.updateProductCache(patient)));
  }


  updatePatient(
    id: string,
    patient: Partial<Patient>
  ): Observable<Patient> {
      return this.http.put<Patient>(`${baseUrl}/patients/${id}`, patient)
      .pipe(tap((patient) => this.updateProductCache(patient)));
  }

  // updateProductCache(patient: Patient) {
  //   const patientId = patient.idPatient;

  //   this.patientCache.set(patientId, patient);

  //   this.patientsCache.forEach((patientResponse) => {
  //     patientResponse.content = patientResponse.content.map(
  //       (currentPatient) =>
  //         currentPatient.idPatient === patientId ? patient : currentPatient
  //     );
  //   });

  //   console.log('Caché actualizado');
  // }

  updateProductCache(patient: Patient) {



  const patientId = patient.idPatient;

  const existingPatient = this.patientCache.get(patientId) || {};

  console.log(existingPatient);

  const mergedPatient = { ...existingPatient, ...patient };

  this.patientCache.set(patientId, mergedPatient);

  this.patientsCache.forEach((patientResponse) => {
    patientResponse.content = patientResponse.content.map(
      (currentPatient) =>
        currentPatient.idPatient === patientId
          ? { ...currentPatient, ...patient }
          : currentPatient
    );
  });

  console.log('Caché actualizado');
}




}
