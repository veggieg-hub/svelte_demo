<script lang="ts">
  import { page } from '$app/state';
  import AppIcon from '$lib/components/AppIcon.svelte';
  import ApplicationPreview from '$lib/components/ApplicationPreview.svelte';
  import SchemaForm from '$lib/components/SchemaForm.svelte';
  import SessionSelector from '$lib/components/SessionSelector.svelte';
  import Steps from '$lib/components/Steps.svelte';
  import { getCourse } from '$lib/data/courses';
  import { applicantFields } from '$lib/schemas/application-form';
  import { applicationStore } from '$lib/stores/application-store.svelte';
  import { createDraft, getFieldsForMode, getSessionSeats, isRegistrationOpen, validateSchemaFields } from '$lib/utils/application';
  import { modeLabels, type ApplicationDraft } from '$lib/types';
import CanNotFindTheCourse from '$lib/components/CanNotFindTheCourse.svelte';
import SubmitSuccess from '$lib/components/SubmitSuccess.svelte';
import StopRegistration from '$lib/components/StopRegistration.svelte';

  const initialCourseId = page.params.courseId ?? '';
  const initialCourse = getCourse(initialCourseId);

  let course = $derived(getCourse(page.params.courseId ?? ''));

  let step = $state(1);
  let draft = $state<ApplicationDraft>(createDraft(initialCourseId, initialCourse?.modes.length === 1 ? initialCourse.modes[0] : ''));
  let personalErrors = $state<Record<string, string>>({});
  let arrangementErrors = $state<Record<string, string>>({});
  let submittedApplicationId = $state<string | null>(null);
  let submitting = $state(false);
  let submitError = $state('');
  let visibleExtraFields = $derived(getFieldsForMode(course?.extraFields, draft.mode));

  const setMode = (mode: ApplicationDraft['mode']) => {
    draft.mode = mode;
    if (mode === 'online') draft.sessionId = '';
    const visibleFieldIds = new Set(getFieldsForMode(course?.extraFields, mode).map((field) => field.id));
    for (const fieldId of Object.keys(draft.extraValues)) {
      if (!visibleFieldIds.has(fieldId)) delete draft.extraValues[fieldId];
    }
  };

  const nextFromPersonal = () => {
    personalErrors = validateSchemaFields(applicantFields, draft.applicant);
    if (Object.keys(personalErrors).length === 0) step = 2;
  };

  const nextFromArrangement = () => {
    const errors: Record<string, string> = {};
    if (!draft.mode) errors.mode = '请选择学习方式';
    if (draft.mode === 'offline') {
      const selected = course?.sessions?.find((session) => session.id === draft.sessionId);
      if (!selected) errors.session = '请选择线下培训地点和时间';
      else if (getSessionSeats(selected) === 0) errors.session = '当前场次已满，请选择其他场次';
    }
    Object.assign(errors, validateSchemaFields(visibleExtraFields, draft.extraValues));
    arrangementErrors = errors;
    if (Object.keys(errors).length === 0) step = 3;
  };

  const submit = async () => {
    if (!course || !isRegistrationOpen(course) || applicationStore.loading) return;

    submitting = true;
    submitError = '';
    try {
      const application = await applicationStore.create(draft);
      submittedApplicationId = application.id;
    } catch {
      submitError = applicationStore.message || '提交失败，请稍后重试。';
    } finally {
      submitting = false;
    }
  };
</script>

<svelte:head>
  <title>{course ? `${course.shortTitle}报名` : '课程不存在'}</title>
</svelte:head>

<main class="page-shell">
  {#if !course}
    <CanNotFindTheCourse />
  {:else if submittedApplicationId}
    <SubmitSuccess submittedApplicationId={submittedApplicationId} draft={draft} />
  {:else if !isRegistrationOpen(course)}
    <StopRegistration />
  {:else}
    <div class="mx-auto max-w-4xl">
      <a class="mb-5 inline-flex items-center gap-1.5 text-sm text-slate-600 transition hover:text-teal-700" href="/">
        <AppIcon name="arrow-left" size={17} />返回课程列表</a>

      <section class="surface overflow-hidden">
        <div class="border-b border-slate-200 px-5 py-5 sm:px-7">
          <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><p class="eyebrow">课程报名</p><h1 class="mt-1 text-2xl font-bold text-slate-900">{course.title}</h1></div>
          </div>
          <div class="mt-7"><Steps current={step} /></div>
        </div>

        <div class="p-5 sm:p-7">
          {#if step === 1}
            <div class="max-w-2xl">
              <h2 class="text-xl font-bold text-slate-900">个人信息</h2>
              <p class="mt-2 text-sm leading-6 text-slate-600">这些信息用于发送课程通知；选择线下学习时也会用于现场签到。</p>
              <div class="mt-6"><SchemaForm fields={applicantFields} bind:values={draft.applicant} errors={personalErrors} /></div>
            </div>
          {:else if step === 2}
            <div class="max-w-2xl">
              <h2 class="text-xl font-bold text-slate-900">学习安排</h2>
              <p class="mt-2 text-sm leading-6 text-slate-600">选择线上或线下学习方式，线下场次会校验剩余名额。</p>

              {#if course.modes.length > 1}
                <fieldset class="mt-7">
                  <legend class="label">学习方式 <span class="text-rose-500">*</span></legend>
                  <div class="grid gap-3 sm:grid-cols-2">
                    {#each course.modes as mode}
                    <label class:mode-selected={draft.mode === mode} class="cursor-pointer rounded-md border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50/50">
                        <input class="sr-only" type="radio" name="learning-mode" value={mode} checked={draft.mode === mode} onchange={() => setMode(mode)} />
                        <span class="flex items-start gap-3"><span class="grid h-9 w-9 place-items-center rounded-md bg-slate-100 text-slate-600"><AppIcon name={mode === 'online' ? 'video' : 'location'} size={18} /></span><span><span class="block font-bold text-slate-800">{modeLabels[mode]}</span><span class="mt-1 block text-xs leading-5 text-slate-500">{mode === 'online' ? '通过线上链接参加' : '到培训地点参加'}</span></span></span>
                      </label>
                    {/each}
                  </div>
                  {#if arrangementErrors.mode}<p class="mt-2 text-xs font-medium text-rose-600">{arrangementErrors.mode}</p>{/if}
                </fieldset>
              {:else}
                <div class="mt-6 flex items-center gap-3 rounded-md border border-teal-100 bg-teal-50 p-4 text-sm text-teal-900"><AppIcon name={course.modes[0] === 'online' ? 'video' : 'location'} size={20} /><span>本课程仅支持<strong class="mx-1">{modeLabels[course.modes[0]]}</strong>，已自动选择。</span></div>
              {/if}

              {#if draft.mode === 'offline'}
                <div class="mt-6"><SessionSelector sessions={course.sessions ?? []} bind:selectedId={draft.sessionId} error={arrangementErrors.session} /></div>
              {:else if draft.mode === 'online'}
                <div class="mt-6 flex gap-3 rounded-md border border-sky-100 bg-sky-50 p-4 text-sm leading-6 text-sky-950"><span class="mt-0.5 shrink-0 text-sky-700"><AppIcon name="video" size={19} /></span><span>{course.onlineInfo ?? '课程链接将在开课前发送到你的邮箱。'}</span></div>
              {/if}

              {#if draft.mode}
                <SchemaForm fields={visibleExtraFields} bind:values={draft.extraValues} errors={arrangementErrors} />
              {/if}
            </div>
          {:else}
            <div class="max-w-2xl">
              <h2 class="text-xl font-bold text-slate-900">确认信息</h2>
              <p class="mt-2 text-sm leading-6 text-slate-600">提交前检查一遍，需要时可以返回对应步骤修改。</p>
              <div class="mt-6"><ApplicationPreview {course} {draft} editable onEdit={(targetStep) => (step = targetStep)} /></div>
              {#if submitError}<p class="mt-4 text-sm text-rose-600">{submitError}</p>{/if}
            </div>
          {/if}

          <div class="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
            {#if step > 1}
              <button class="btn-secondary" onclick={() => (step -= 1)}><AppIcon name="arrow-left" size={17} />上一步</button>
            {/if}
            {#if step < 3}
              <button class="btn-primary" onclick={step === 1 ? nextFromPersonal : nextFromArrangement} disabled={applicationStore.loading}>{applicationStore.loading ? '读取数据中...' : '下一步'} <AppIcon name="arrow-right" size={17} /></button>
            {:else}
              <button class="btn-primary" onclick={submit} disabled={applicationStore.loading || submitting}>{submitting ? '提交中...' : '确认并提交'} <AppIcon name="check" size={17} /></button>
            {/if}
          </div>
        </div>
      </section>
    </div>
  {/if}
</main>

<style>
  .mode-selected { border-color: #0f766e; background: #f0fdfa; box-shadow: 0 0 0 3px #ccfbf1; }
</style>
