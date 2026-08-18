import { courses, getCourse, initialApplications } from '$lib/data/courses';
import { createApplication, getApplications, updateApplication } from '$lib/services/application-api';
import type { Application, ApplicationDraft } from '$lib/types';
import { copyApplicant, copyExtraValues } from '$lib/utils/application';

const createInitialApplications = () => initialApplications.map((application) => structuredClone(application));

let applications = $state<Application[]>(createInitialApplications());
let isLoading = $state(false);
let isSaving = $state(false);
let error = $state('');
let sessionVersion = $state(0);
let loaded = false;
let loadingTask: Promise<void> | null = null;

const createId = () => `APP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(Date.now()).slice(-5)}`;

const getSessionEnrollments = () => {
  const enrollments: Record<string, number> = {};

  for (const course of courses) {
    for (const session of course.sessions ?? []) {
      enrollments[`${course.id}:${session.id}`] = session.enrolled;
    }
  }

  return enrollments;
};

const restoreSessionEnrollments = (enrollments: Record<string, number>) => {
  for (const course of courses) {
    for (const session of course.sessions ?? []) {
      const enrolled = enrollments[`${course.id}:${session.id}`];
      if (typeof enrolled === 'number') session.enrolled = Math.max(0, Math.min(session.capacity, enrolled));
    }
  }

  sessionVersion += 1;
};

const adjustSessionEnrollment = (courseId: string, sessionId: string | undefined, adjustment: number) => {
  if (!sessionId) return;
  const session = getCourse(courseId)?.sessions?.find((item) => item.id === sessionId);
  if (session) {
    session.enrolled = Math.max(0, Math.min(session.capacity, session.enrolled + adjustment));
    sessionVersion += 1;
  }
};

const load = async () => {
  if (loaded) return;
  if (loadingTask) return loadingTask;
  isLoading = true;
  error = '';
  loadingTask = (async () => {
    try {
      const data = await getApplications();
      applications = data.map((application) => structuredClone(application));
      loaded = true;
      if (import.meta.env.DEV) console.log('application list', data.length);
    } catch {
      error = '申请数据加载失败，请刷新后重试。';
    } finally {
      isLoading = false;
      loadingTask = null;
    }
  })();

  return loadingTask;
};

export const applicationStore = {
  get all() {
    return applications;
  },
  get loading() {
    return isLoading;
  },
  get saving() {
    return isSaving;
  },
  get message() {
    return error;
  },
  get sessionVersion() {
    return sessionVersion;
  },
  load,
  async create(draft: ApplicationDraft): Promise<Application> {
    await load();
    isSaving = true;
    error = '';

    const previousApplications = applications;
    const previousEnrollments = getSessionEnrollments();
    const now = new Date().toISOString();
    const application: Application = {
      id: createId(),
      courseId: draft.courseId,
      mode: draft.mode as Application['mode'],
      sessionId: draft.sessionId || undefined,
      applicant: copyApplicant(draft.applicant),
      extraValues: copyExtraValues(draft.extraValues),
      status: 'pending',
      createdAt: now,
      updatedAt: now
    };

    if (application.mode === 'offline') adjustSessionEnrollment(application.courseId, application.sessionId, 1);
    applications = [application, ...applications];
    if (import.meta.env.DEV) console.log('new apply', application.courseId);

    try {
      await createApplication(application);
      return application;
    } catch {
      applications = previousApplications;
      restoreSessionEnrollments(previousEnrollments);
      error = '提交失败，请稍后重试。';
      throw new Error(error);
    } finally {
      isSaving = false;
    }
  },
  async update(applicationId: string, draft: ApplicationDraft) {
    await load();
    isSaving = true;
    error = '';

    const previousApplications = applications;
    const previousEnrollments = getSessionEnrollments();
    let updatedApplication: Application | undefined;
    applications = applications.map((application) => {
      if (application.id !== applicationId) return application;

      const nextMode = draft.mode as Application['mode'];
      const nextSessionId = draft.sessionId || undefined;
      const sessionChanged = application.sessionId !== nextSessionId;

      if (application.mode === 'offline' && (nextMode !== 'offline' || sessionChanged)) {
        adjustSessionEnrollment(application.courseId, application.sessionId, -1);
      }
      if (nextMode === 'offline' && (application.mode !== 'offline' || sessionChanged)) {
        adjustSessionEnrollment(application.courseId, nextSessionId, 1);
      }

      const nextApplication: Application = {
        ...application,
        mode: nextMode,
        sessionId: nextSessionId,
        applicant: copyApplicant(draft.applicant),
        extraValues: copyExtraValues(draft.extraValues),
        updatedAt: new Date().toISOString()
      };
      updatedApplication = nextApplication;
      return nextApplication;
    });

    try {
      if (updatedApplication) await updateApplication(updatedApplication);
    } catch {
      applications = previousApplications;
      restoreSessionEnrollments(previousEnrollments);
      error = '保存失败，请稍后重试。';
      throw new Error(error);
    } finally {
      isSaving = false;
    }
  },
  find(applicationId: string) {
    return applications.find((application) => application.id === applicationId);
  }
};

if (typeof window !== 'undefined') void applicationStore.load();
