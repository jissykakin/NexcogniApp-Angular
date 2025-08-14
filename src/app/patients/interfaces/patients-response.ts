import { Patient } from "./patient";

export interface PatientResponse {
  content:          Patient[];
  pageable:         Pageable;
  totalPages:       number;
  totalElements:    number;
  last:             boolean;
  size:             number;
  number:           number;
  sort:             Sort;
  numberOfElements: number;
  first:            boolean;
  empty:            boolean;
}

export interface Content {
  idPatient:      string;
  dni:            number;
  name:           string;
  email:          string;
  age:            number;
  professionalId: string;
}

export interface Pageable {
  pageNumber: number;
  pageSize:   number;
  sort:       Sort;
  offset:     number;
  paged:      boolean;
  unpaged:    boolean;
}

export interface Sort {
  empty:    boolean;
  unsorted: boolean;
  sorted:   boolean;
}

export interface ParamsPatients{
  dni: string;
  name: string;
  page: number;
  size: number;
  sortBy: string;
  sortDirection: string
}
