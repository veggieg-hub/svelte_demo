import type { Application, Course } from '$lib/types';

export const courses: Course[] = [
  {
    id: 'frontend-basics',
    title: '前端基础培训',
    shortTitle: '前端基础',
    description: '介绍常用的 HTML、CSS 和 JavaScript 开发方式。',
    startAt: '2026-09-18T09:30:00+08:00',
    registrationDeadline: '2026-09-15T23:59:00+08:00',
    modes: ['online', 'offline'],
    onlineInfo: '课程链接会在开课前发送到报名邮箱。',
    sessions: [
      {
        id: 'frontend-shanghai',
        location: '上海培训室',
        address: '上海市徐汇区培训中心 3 楼',
        date: '2026-09-18',
        startTime: '09:30',
        endTime: '16:30',
        capacity: 20,
        enrolled: 12
      },
      {
        id: 'frontend-hangzhou',
        location: '杭州培训室',
        address: '杭州市西湖区培训中心 2 楼',
        date: '2026-09-18',
        startTime: '09:30',
        endTime: '16:30',
        capacity: 12,
        enrolled: 12
      }
    ],
    extraFields: [
      {
        id: 'lunch',
        label: '午餐安排',
        type: 'select',
        required: true,
        showForModes: ['offline'],
        options: [
          { label: '需要午餐', value: 'yes' },
          { label: '不需要午餐', value: 'no' }
        ]
      }
    ]
  },
  {
    id: 'data-visualization',
    title: '数据可视化入门',
    shortTitle: '数据可视化',
    description: '学习用图表整理和展示基础业务数据。',
    startAt: '2026-09-24T13:30:00+08:00',
    registrationDeadline: '2026-09-21T23:59:00+08:00',
    modes: ['online'],
    onlineInfo: '课程链接会在开课前发送到报名邮箱。'
  },
  {
    id: 'web-accessibility',
    title: '网页无障碍基础',
    shortTitle: '无障碍基础',
    description: '了解常见的无障碍问题，以及前端开发中的基础改进方式。',
    startAt: '2026-08-12T14:00:00+08:00',
    registrationDeadline: '2026-08-09T23:59:00+08:00',
    modes: ['online'],
    onlineInfo: '本期课程已经结束，后续课程安排会通过邮箱通知。'
  },
  {
    id: 'workplace-communication',
    title: '职场沟通训练',
    shortTitle: '职场沟通',
    description: '通过常见工作场景练习信息同步和会议表达。',
    startAt: '2026-08-15T09:30:00+08:00',
    registrationDeadline: '2026-08-12T23:59:00+08:00',
    modes: ['online'],
    onlineInfo: '本期课程已经结束，后续课程安排会通过邮箱通知。'
  }
];

export const initialApplications: Application[] = [
  {
    id: 'APP-001',
    courseId: 'frontend-basics',
    mode: 'offline',
    sessionId: 'frontend-shanghai',
    applicant: {
      name: '张三',
      phone: '13800138001',
      email: 'zhangsan@example.com',
      address: '上海市徐汇区',
      department: '产品部',
      remark: ''
    },
    extraValues: { lunch: 'yes' },
    status: 'confirmed',
    createdAt: '2026-08-12T10:00:00+08:00',
    updatedAt: '2026-08-12T10:00:00+08:00'
  },
  {
    id: 'APP-002',
    courseId: 'data-visualization',
    mode: 'online',
    applicant: {
      name: '李四',
      phone: '13900139002',
      email: 'lisi@example.com',
      address: '北京市朝阳区',
      department: '运营部',
      remark: ''
    },
    extraValues: {},
    status: 'pending',
    createdAt: '2026-08-10T14:00:00+08:00',
    updatedAt: '2026-08-10T14:00:00+08:00'
  },
  {
    id: 'APP-003',
    courseId: 'frontend-basics',
    mode: 'online',
    applicant: {
      name: '王五',
      phone: '13700137003',
      email: 'wangwu@example.com',
      address: '杭州市西湖区',
      department: '技术部',
      remark: ''
    },
    extraValues: {},
    status: 'waitlisted',
    createdAt: '2026-08-08T09:00:00+08:00',
    updatedAt: '2026-08-08T09:00:00+08:00'
  },
  {
    id: 'APP-004',
    courseId: 'web-accessibility',
    mode: 'online',
    applicant: {
      name: '赵六',
      phone: '13600136004',
      email: 'zhaoliu@example.com',
      address: '广州市天河区',
      department: '设计部',
      remark: ''
    },
    extraValues: {},
    status: 'confirmed',
    createdAt: '2026-08-06T15:20:00+08:00',
    updatedAt: '2026-08-06T15:20:00+08:00'
  },
  {
    id: 'APP-005',
    courseId: 'workplace-communication',
    mode: 'online',
    applicant: {
      name: '钱七',
      phone: '13500135005',
      email: 'qianqi@example.com',
      address: '深圳市南山区',
      department: '客户成功部',
      remark: '已完成课程学习'
    },
    extraValues: {},
    status: 'confirmed',
    createdAt: '2026-08-10T11:40:00+08:00',
    updatedAt: '2026-08-10T11:40:00+08:00'
  }
];

export const getCourse = (courseId: string) => courses.find((course) => course.id === courseId);
