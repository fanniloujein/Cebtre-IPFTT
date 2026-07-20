export interface Group {
  id: string;
  name: string;
  level: string;
  specialty: string;
  schoolYear: string;
  studentCount: number;
  capacity: number;
  /** Professeur(s) responsable(s) du groupe (dérivé des modules enseignés). */
  teacherNames: string[];
}

export interface GroupFormValues {
  name: string;
  level: string;
  specialty: string;
  schoolYear: string;
  capacity: number;
}
