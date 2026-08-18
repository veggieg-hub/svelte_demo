import { describe, expect, it } from 'vitest';
import { courses } from '../src/lib/data/courses';
import {
  canEditApplication,
  getFieldsForMode,
  getSessionSeats,
  isRegistrationOpen,
  isSessionAvailable,
  validateSchemaFields
} from '../src/lib/utils/application';
import { getDashboardSummary, getModeDistribution, getStatusDistribution } from '../src/lib/utils/analytics';
import { initialApplications } from '../src/lib/data/courses';
import { applicationStatusLabels, modeLabels } from '../src/lib/types';
import { applicantFields } from '../src/lib/schemas/application-form';

describe('报名规则', () => {
  it('校验个人信息中的必填项、手机号和邮箱', () => {
    const errors = validateSchemaFields(applicantFields, { name: '', phone: '123', email: 'invalid', address: '', department: '' });

    expect(errors).toEqual({
      name: '请填写姓名',
      phone: '请输入 11 位中国大陆手机号',
      email: '请输入有效邮箱',
      address: '请填写联系地址',
      department: '请填写所属部门'
    });
  });

  it('接受完整的个人信息', () => {
    expect(
      validateSchemaFields(applicantFields, {
        name: '陈大文',
        phone: '13800138000',
        email: 'daManChan@example.com',
        address: '广州市越秀区东风路1号',
        department: '研发部'
      })
    ).toEqual({});
  });

  it('允许备注留空或填写', () => {
    const commonValues = {
      name: '陈大文',
      phone: '13800138000',
      email: 'daManChan@example.com',
      address: '广州市越秀区东风路1号',
      department: '研发部'
    };

    expect(validateSchemaFields(applicantFields, { ...commonValues, remark: '' })).toEqual({});
    expect(validateSchemaFields(applicantFields, { ...commonValues, remark: '当天需要无障碍通道' })).toEqual({});
  });

  it('满额线下场次不可选择', () => {
    const course = courses.find((item) => item.id === 'frontend-basics')!;
    const fullSession = course.sessions!.find((session) => session.id === 'frontend-hangzhou')!;
    const availableSession = course.sessions!.find((session) => session.id === 'frontend-shanghai')!;

    expect(getSessionSeats(fullSession)).toBe(0);
    expect(isSessionAvailable(fullSession)).toBe(false);
    expect(isSessionAvailable(availableSession)).toBe(true);
  });

  it('只在对应学习方式展示并校验课程扩展字段', () => {
    const course = courses.find((item) => item.id === 'frontend-basics')!;
    const onlineFields = getFieldsForMode(course.extraFields, 'online');
    const offlineFields = getFieldsForMode(course.extraFields, 'offline');

    expect(onlineFields).toEqual([]);
    expect(validateSchemaFields(onlineFields, {})).toEqual({});
    expect(offlineFields.map((field) => field.id)).toEqual(['lunch']);
    expect(validateSchemaFields(offlineFields, {})).toEqual({
      lunch: '请填写午餐安排'
    });
  });

  it('只允许开课前 24 小时以前编辑', () => {
    const course = courses.find((item) => item.id === 'frontend-basics')!;

    expect(canEditApplication(course, new Date('2026-09-17T09:29:59+08:00'))).toBe(true);
    expect(canEditApplication(course, new Date('2026-09-17T09:30:00+08:00'))).toBe(false);
  });

  it('在报名截止之前允许提交', () => {
    const course = courses.find((item) => item.id === 'data-visualization')!;

    expect(isRegistrationOpen(course, new Date('2026-09-21T23:59:00+08:00'))).toBe(true);
    expect(isRegistrationOpen(course, new Date('2026-09-22T00:00:00+08:00'))).toBe(false);
  });

  it('已结束课程不能报名，也不能再编辑申请', () => {
    const course = courses.find((item) => item.id === 'web-accessibility')!;
    const now = new Date('2026-08-19T12:00:00+08:00');

    expect(isRegistrationOpen(course, now)).toBe(false);
    expect(canEditApplication(course, now)).toBe(false);
  });
});

describe('统计聚合', () => {
  it('聚合申请总数、确认数、线下申请和确认率', () => {
    expect(getDashboardSummary(initialApplications)).toEqual({
      total: 5,
      confirmed: 3,
      offline: 1,
      attendanceRate: 60
    });
  });

  it('按状态和学习方式统计申请', () => {
    expect(getStatusDistribution(initialApplications, applicationStatusLabels)).toEqual([
      { label: '已确认', value: 3 },
      { label: '待审核', value: 1 },
      { label: '候补中', value: 1 },
      { label: '已取消', value: 0 }
    ]);
    expect(getModeDistribution(initialApplications, modeLabels)).toEqual([
      { label: '线上学习', value: 4 },
      { label: '线下学习', value: 1 }
    ]);
  });
});
