import { initialApplications } from '$lib/data/courses';
import type { Application } from '$lib/types';

const wait = () => new Promise<void>((resolve) => window.setTimeout(resolve, 350));

const cloneInitialApplications = () => initialApplications.map((application) => structuredClone(application));

export const getApplications = async (): Promise<Application[]> => {
  await wait();
  return cloneInitialApplications();
};

export const createApplication = async (application: Application): Promise<Application> => {
  await wait();
  return application;
};

export const updateApplication = async (application: Application): Promise<Application> => {
  await wait();
  return application;
};
