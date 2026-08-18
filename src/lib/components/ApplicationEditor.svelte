<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import SchemaForm from '$lib/components/SchemaForm.svelte';
  import SessionSelector from '$lib/components/SessionSelector.svelte';
  import { applicantFields } from '$lib/schemas/application-form';
  import { applicationStore } from '$lib/stores/application-store.svelte';
  import { createDraftFromApplication, getFieldsForMode, getSessionSeats, validateSchemaFields } from '$lib/utils/application';
  import { modeLabels, type Application, type ApplicationDraft, type Course } from '$lib/types';

  let { application, course, onSaved, onCancel }: { application: Application; course: Course; onSaved: () => void; onCancel: () => void } = $props();

  const createInitialDraft = () => createDraftFromApplication(application);
  const draftSeed = createInitialDraft();
  let draft = $state<ApplicationDraft>(draftSeed);
  let personalErrors = $state<Record<string, string>>({});
  let errors = $state<Record<string, string>>({});
  let saving = $state(false);
  let saveError = $state('');
  let visibleExtraFields = $derived(getFieldsForMode(course.extraFields, draft.mode));

  const setMode = (mode: ApplicationDraft['mode']) => {
    draft.mode = mode;
    if (mode === 'online') draft.sessionId = '';
    const visibleFieldIds = new Set(getFieldsForMode(course.extraFields, mode).map((field) => field.id));
    for (const fieldId of Object.keys(draft.extraValues)) {
      if (!visibleFieldIds.has(fieldId)) delete draft.extraValues[fieldId];
    }
  };

  const submit = async () => {
    personalErrors = validateSchemaFields(applicantFields, draft.applicant);
    const nextErrors: Record<string, string> = { ...validateSchemaFields(visibleExtraFields, draft.extraValues) };
    if (!draft.mode) nextErrors.mode = '请选择学习方式';
    if (draft.mode === 'offline') {
      const session = course.sessions?.find((item) => item.id === draft.sessionId);
      if (!session) nextErrors.session = '请选择线下培训地点和时间';
      else if (getSessionSeats(session) === 0 && session.id !== application.sessionId) nextErrors.session = '当前场次已满，请选择其他场次';
    }
    errors = nextErrors;
    if (Object.keys(personalErrors).length || Object.keys(nextErrors).length) return;

    saving = true;
    saveError = '';
    try {
      await applicationStore.update(application.id, draft);
      onSaved();
    } catch {
      saveError = applicationStore.message || '保存失败，请稍后重试。';
    } finally {
      saving = false;
    }
  };
</script>

<div class="surface overflow-hidden">
  <div class="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
    <div><h2 class="text-xl font-bold text-slate-900">修改申请</h2><p class="mt-1 text-sm text-slate-600">{course.title}</p></div>
    <button class="grid h-9 w-9 place-items-center rounded-md text-slate-500 hover:bg-slate-100" onclick={onCancel} aria-label="关闭编辑"><AppIcon name="close" size={19} /></button>
  </div>

  <div class="space-y-7 p-5 sm:p-6">
    <section>
      <h3 class="text-base font-semibold text-slate-800">个人信息</h3>
      <div class="mt-4"><SchemaForm fields={applicantFields} bind:values={draft.applicant} errors={personalErrors} isEdit={true} /></div>
    </section>

    <section class="border-t border-slate-200 pt-6">
      <h3 class="text-base font-semibold text-slate-800">学习安排</h3>
      {#if course.modes.length > 1}
        <fieldset class="mt-4">
          <legend class="label">学习方式 <span class="text-rose-500">*</span></legend>
          <div class="grid gap-3 sm:grid-cols-2">
            {#each course.modes as mode}
              <label class:mode-selected={draft.mode === mode} class="cursor-pointer rounded-md border border-slate-200 p-3 text-sm transition hover:border-teal-300">
                <input class="sr-only" type="radio" name="edit-learning-mode" value={mode} checked={draft.mode === mode} onchange={() => setMode(mode)} />
                <span class="font-semibold text-slate-800">{modeLabels[mode]}</span>
              </label>
            {/each}
          </div>
          {#if errors.mode}<p class="mt-2 text-xs font-medium text-rose-600">{errors.mode}</p>{/if}
        </fieldset>
      {/if}

      {#if draft.mode === 'offline'}
        <div class="mt-5"><SessionSelector sessions={course.sessions ?? []} bind:selectedId={draft.sessionId} error={errors.session} /></div>
      {:else}
        <div class="mt-5 rounded-md border border-sky-100 bg-sky-50 p-4 text-sm leading-6 text-sky-950">{course.onlineInfo ?? '学习链接将在开课前发送。'}</div>
      {/if}

      <SchemaForm fields={visibleExtraFields} bind:values={draft.extraValues} {errors} />
    </section>
  </div>

  <div class="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-5 py-4 sm:px-6">
    {#if saveError}<p class="mr-auto text-sm text-rose-600">{saveError}</p>{/if}
    <button class="btn-secondary" onclick={onCancel} disabled={saving}>取消</button>
    <button class="btn-primary" onclick={submit} disabled={saving}>{saving ? '保存中...' : '保存'}</button>
  </div>
</div>

<style>
  .mode-selected { border-color: #0f766e; background: #f0fdfa; }
</style>
