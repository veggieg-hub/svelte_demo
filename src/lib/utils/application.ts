import type { Applicant, Application, ApplicationDraft, Course, FormFieldSchema, LearningMode, Session } from '$lib/types';
import {regx} from '$lib/utils/util';
export const emptyApplicant = (): Applicant => ({
  name: '',
  phone: '',
  email: '',
  address: '',
  department: '',
  remark: ''
});

export const copyApplicant = (applicant: Applicant): Applicant => ({
  name: applicant.name,
  phone: applicant.phone,
  email: applicant.email,
  address: applicant.address,
  department: applicant.department,
  remark: applicant.remark
});

export const copyExtraValues = (values: Record<string, string>): Record<string, string> => ({ ...values });

export const createDraft = (courseId: string, mode: LearningMode | '' = ''): ApplicationDraft => ({
  courseId,
  mode,
  sessionId: '',
  applicant: emptyApplicant(),
  extraValues: {}
});

export const createDraftFromApplication = (application: Application): ApplicationDraft => ({
  courseId: application.courseId,
  mode: application.mode,
  sessionId: application.sessionId ?? '',
  applicant: copyApplicant(application.applicant),
  extraValues: copyExtraValues(application.extraValues)
});

export const formatDate = (value: string, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options
  }).format(new Date(value));

export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(value));

export const getSessionSeats = (session: Session) => Math.max(0, session.capacity - session.enrolled);

export const isSessionAvailable = (session: Session) => getSessionSeats(session) > 0;

export const isRegistrationOpen = (course: Course, now = new Date()) => now.getTime() <= new Date(course.registrationDeadline).getTime();

export const canEditApplication = (course: Course, now = new Date()) => {
  const freezeAt = new Date(course.startAt).getTime() - 24 * 60 * 60 * 1000;
  return now.getTime() < freezeAt;
};

export const validateSchemaFields = (fields: FormFieldSchema[] | undefined, values: Record<string, string>) => {
  const errors: Record<string, string> = {};

  for (const field of fields ?? []) {
    const value = values[field.id]?.trim() ?? '';

    if (field.required && !value) {
      errors[field.id] = `请填写${field.label}`;
      continue;
    }

    if (!value) continue;

    if (field.validation === 'phone' && !regx[field.validation].test(value.replace(/\s/g, ''))) {
      errors[field.id] = '请输入 11 位中国大陆手机号';
    }

    if (field.validation === 'email' && !regx[field.validation].test(value)) {
      errors[field.id] = '请输入有效邮箱';
    }
  }

  return errors;
};

export const getFieldsForMode = (fields: FormFieldSchema[] | undefined, mode: LearningMode | '') =>
  (fields ?? []).filter((field) => !field.showForModes || (mode !== '' && field.showForModes.includes(mode)));

export const fieldValueLabel = (field: FormFieldSchema, value: string | undefined) =>
  field.options?.find((option) => option.value === value)?.label ?? value ?? '未填写';

export const sessionDateLabel = (session: Session) => `${formatDate(session.date)} ${session.startTime}–${session.endTime}`;
