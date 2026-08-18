import type { FormFieldSchema } from '$lib/types';

export const applicantFields: FormFieldSchema[] = [
  {
    id: 'name',
    label: '姓名',
    type: 'text',
    required: true,
    placeholder: '请输入姓名',
  },
  {
    id: 'phone',
    label: '联系电话',
    type: 'text',
    inputType: 'tel',
    required: true,
    placeholder: '例如 138 0000 0000',
    validation: 'phone',
    canEdit: true,
  },
  {
    id: 'email',
    label: '工作邮箱',
    type: 'text',
    inputType: 'email',
    required: true,
    placeholder: 'name@company.com',
    validation: 'email',
    canEdit: true,
  },
  {
    id: 'department',
    label: '所属部门',
    type: 'text',
    required: true,
    placeholder: '例如 产品部',
    canEdit: true,
  },
  {
    id: 'address',
    label: '联系地址',
    type: 'textarea',
    required: true,
    placeholder: '例如 上海市徐汇区'
  },
  {
    id: 'remark',
    label: '备注',
    type: 'textarea',
    placeholder: '如有特殊情况，可在这里补充说明',
    helpText: '选填'
  }
];
