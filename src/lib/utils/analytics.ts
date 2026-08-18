import type { Application, ApplicationStatus, Course, LearningMode } from '$lib/types';

export interface DashboardSummary {
  total: number;
  confirmed: number;
  offline: number;
  attendanceRate: number;
}

export interface DistributionItem {
  label: string;
  value: number;
}

export interface CourseRegistration {
  course: Course;
  count: number;
}

export const getDashboardSummary = (applications: Application[]): DashboardSummary => {
  const activeApplications = applications.filter((application) => application.status !== 'cancelled');
  const confirmed = applications.filter((application) => application.status === 'confirmed').length;
  const offline = activeApplications.filter((application) => application.mode === 'offline').length;

  return {
    total: applications.length,
    confirmed,
    offline,
    attendanceRate: applications.length ? Math.round((confirmed / applications.length) * 100) : 0
  };
};

export const getStatusDistribution = (applications: Application[], labels: Record<ApplicationStatus, string>): DistributionItem[] => {
  const statuses: ApplicationStatus[] = ['confirmed', 'pending', 'waitlisted', 'cancelled'];
  return statuses.map((status) => ({
    label: labels[status],
    value: applications.filter((application) => application.status === status).length
  }));
};

export const getModeDistribution = (applications: Application[], labels: Record<LearningMode, string>): DistributionItem[] => {
  const modes: LearningMode[] = ['online', 'offline'];
  return modes.map((mode) => ({
    label: labels[mode],
    value: applications.filter((application) => application.mode === mode && application.status !== 'cancelled').length
  }));
};

export const getCourseRegistrations = (courses: Course[], applications: Application[]): CourseRegistration[] =>
  courses.map((course) => ({
    course,
    count: applications.filter((application) => application.courseId === course.id && application.status !== 'cancelled').length
  }));
