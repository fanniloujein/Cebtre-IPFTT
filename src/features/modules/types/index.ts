export interface CourseModule {
  id: string;
  name: string;
  description: string;
  hoursVolume: number;
  teacherName: string;
  groupName: string;
}

export interface ModuleFormValues {
  name: string;
  description: string;
  hoursVolume: number;
  teacherName: string;
  groupName: string;
}
