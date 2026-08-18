import { render } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import SchemaForm from '../src/lib/components/SchemaForm.svelte';
import SessionSelector from '../src/lib/components/SessionSelector.svelte';
import { courses } from '../src/lib/data/courses';
import { applicantFields } from '../src/lib/schemas/application-form';

describe('可复用表单组件', () => {
  it('根据 Schema 渲染基础字段和课程动态字段', () => {
    const course = courses.find((item) => item.id === 'frontend-basics')!;
    const { getByText, getByRole } = render(SchemaForm, {
      props: { fields: course.extraFields, values: {}, errors: {} }
    });

    expect(getByText('午餐安排')).toBeTruthy();
    expect(getByRole('combobox')).toBeTruthy();

    const personalForm = render(SchemaForm, {
      props: { fields: applicantFields, values: {}, errors: {} }
    });
    expect(personalForm.getByPlaceholderText('name@company.com')).toBeTruthy();
  });

  it('把满额场次禁用，同时保留有余量的场次', () => {
    const course = courses.find((item) => item.id === 'frontend-basics')!;
    const { getByRole } = render(SessionSelector, {
      props: { sessions: course.sessions, selectedId: '', error: '' }
    });

    expect(getByRole('radio', { name: /杭州培训室/ })).toHaveProperty('disabled', true);
    expect(getByRole('radio', { name: /上海培训室/ })).toHaveProperty('disabled', false);
  });
});
