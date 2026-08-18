<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import { applicantFields } from '$lib/schemas/application-form';
  import { fieldValueLabel, formatDate, getFieldsForMode, sessionDateLabel } from '$lib/utils/application';
  import { modeLabels, type ApplicationDraft, type Course } from '$lib/types';

  let { course, draft, editable = false, onEdit }: { course: Course; draft: ApplicationDraft; editable?: boolean; onEdit: (step: number) => void } = $props();

  let selectedSession = $derived(course.sessions?.find((session) => session.id === draft.sessionId));
  let visibleExtraFields = $derived(getFieldsForMode(course.extraFields, draft.mode));
</script>

<div class="space-y-4">
  <section class="rounded-md border border-slate-200 p-4">
    <div class="flex items-center justify-between gap-4">
      <h3 class="font-semibold text-slate-800">个人信息</h3>
      {#if editable}<button class="text-sm text-teal-700 hover:text-teal-800" onclick={() => onEdit(1)}><AppIcon name="edit" size={15} />修改</button>{/if}
    </div>
    <dl class="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
      {#each applicantFields as field}
        {#if field.required || draft.applicant[field.id]}
          <div class={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <dt>{field.label}</dt>
            <dd>{fieldValueLabel(field, draft.applicant[field.id])}</dd>
          </div>
        {/if}
      {/each}
    </dl>
  </section>

  <section class="rounded-md border border-slate-200 p-4">
    <div class="flex items-center justify-between gap-4">
      <h3 class="font-semibold text-slate-800">学习安排</h3>
      {#if editable}<button class="text-sm text-teal-700 hover:text-teal-800" onclick={() => onEdit(2)}><AppIcon name="edit" size={15} />修改</button>{/if}
    </div>
    <dl class="mt-4 grid gap-y-3 text-sm">
      <div><dt>课程</dt><dd>{course.title}</dd></div>
      <div><dt>课程时间</dt><dd>{formatDate(course.startAt, { month: 'long', day: 'numeric' })} · {new Date(course.startAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })}</dd></div>
      <div><dt>学习方式</dt><dd>{draft.mode ? modeLabels[draft.mode] : '未选择'}</dd></div>
      {#if draft.mode === 'offline' && selectedSession}
        <div><dt>培训地点</dt><dd>{selectedSession.location} · {selectedSession.address}</dd></div>
        <div><dt>培训时段</dt><dd>{sessionDateLabel(selectedSession)}</dd></div>
      {:else if draft.mode === 'online'}
        <div><dt>线上安排</dt><dd>{course.onlineInfo ?? '开课前发送学习链接'}</dd></div>
      {/if}
      {#each visibleExtraFields as field}
        {#if draft.extraValues[field.id]}
          <div><dt>{field.label}</dt><dd>{fieldValueLabel(field, draft.extraValues[field.id])}</dd></div>
        {/if}
      {/each}
    </dl>
  </section>

  <p class="text-xs leading-5 text-slate-500">提交后可在开课前 24 小时以前到“我的申请”修改信息。</p>
</div>

<style>
  dt { color: #64748b; font-size: 0.75rem; margin-bottom: 0.23rem; }
  dd { color: #1e293b; font-weight: 500; line-height: 1.5; margin: 0; }
</style>
