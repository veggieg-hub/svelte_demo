export type LearningMode = 'online' | 'offline';

export type ApplicationStatus = 'confirmed' | 'pending' | 'waitlisted' | 'cancelled';

export type FieldType = 'text' | 'select' | 'textarea' | 'radio';

export type InputType = 'text' | 'tel' | 'email';

export type ValidationType = 'phone' | 'email';

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormFieldSchema {
  id: string;
  label: string;
  type: FieldType;
  inputType?: InputType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  options?: SelectOption[];
  validation?: ValidationType;
  showForModes?: LearningMode[];
  canEdit?:boolean
}

export interface Session {
  id: string;
  location: string;
  address: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolled: number;
}

export interface Course {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  startAt: string;
  registrationDeadline: string;
  modes: LearningMode[];
  onlineInfo?: string;
  sessions?: Session[];
  extraFields?: FormFieldSchema[];
}

export interface Applicant extends Record<string, string> {
  name: string;
  phone: string;
  email: string;
  address: string;
  department: string;
  remark: string;
}

export interface Application {
  id: string;
  courseId: string;
  mode: LearningMode;
  sessionId?: string;
  applicant: Applicant;
  extraValues: Record<string, string>;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationDraft {
  courseId: string;
  mode: LearningMode | '';
  sessionId: string;
  applicant: Applicant;
  extraValues: Record<string, string>;
}

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
  confirmed: '已确认',
  pending: '待审核',
  waitlisted: '候补中',
  cancelled: '已取消'
};

export const modeLabels: Record<LearningMode, string> = {
  online: '线上学习',
  offline: '线下学习'
};
