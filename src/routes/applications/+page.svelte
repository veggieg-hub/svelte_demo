<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import ApplicationEditor from '$lib/components/ApplicationEditor.svelte';
  import EmptyState from '$lib/components/EmptyState.svelte';
  import { getCourse } from '$lib/data/courses';
  import { applicationStore } from '$lib/stores/application-store.svelte';
  import { canEditApplication, formatDateTime, sessionDateLabel } from '$lib/utils/application';
  import { applicationStatusLabels, modeLabels, type Application, type ApplicationStatus } from '$lib/types';

  let activeFilter = $state<'all' | ApplicationStatus>('all');
  let editingId = $state<string | null>(null);
  let savedNotice = $state(false);
  let applications = $derived(applicationStore.all);
  let filteredApplications = $derived(activeFilter === 'all' ? applications : applications.filter((application) => application.status === activeFilter));
  let editingApplication = $derived(editingId ? applications.find((application) => application.id === editingId) : undefined);
  let editingCourse = $derived(editingApplication ? getCourse(editingApplication.courseId) : undefined);

  const statusStyles: Record<ApplicationStatus, string> = {
    confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    pending: 'bg-amber-50 text-amber-700 border-amber-100',
    waitlisted: 'bg-violet-50 text-violet-700 border-violet-100',
    cancelled: 'bg-slate-100 text-slate-500 border-slate-200'
  };

  const filters: { key: 'all' | ApplicationStatus; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'confirmed', label: '已确认' },
    { key: 'pending', label: '待审核' },
    { key: 'waitlisted', label: '候补中' }
  ];

  const finishEdit = () => {
    editingId = null;
    savedNotice = true;
    window.setTimeout(() => (savedNotice = false), 2600);
  };

  const getSessionText = (application: Application) => {
    const course = getCourse(application.courseId);
    const session = course?.sessions?.find((item) => item.id === application.sessionId);
    return session ? `${session.location} · ${sessionDateLabel(session)}` : course?.onlineInfo ?? '线上学习安排将在开课前通知';
  };
</script>

<svelte:head><title>我的申请</title></svelte:head>

<main class="page-shell">
  <div class="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">我的申请</h1>
      <p class="mt-2 text-sm text-slate-600">开课前 24 小时以前可以修改报名信息。</p>
    </div>
    <a class="btn-primary w-fit" href="/"><AppIcon name="book" size={17} />查看课程</a>
  </div>

  {#if savedNotice}
    <p class="mt-5 rounded-md border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800">修改已保存。</p>
  {/if}

  {#if applicationStore.loading}
    <section class="surface mt-5 p-8 text-center text-sm text-slate-500">正在读取申请数据...</section>
  {:else}
    {#if applicationStore.message}<p class="mt-5 text-sm text-rose-600">{applicationStore.message}</p>{/if}
  <div class="mt-5 flex flex-wrap gap-2" aria-label="按申请状态筛选">
    {#each filters as filter}
      <button class:filter-active={activeFilter === filter.key} class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50" onclick={() => (activeFilter = filter.key)}>{filter.label}</button>
    {/each}
  </div>

  {#if filteredApplications.length}
    <section class="mt-4 space-y-3">
      {#each filteredApplications as application}
        {@const course = getCourse(application.courseId)}
        {@const editable = course ? canEditApplication(course) : false}
        <article class="surface p-4 sm:p-5">
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-base font-semibold text-slate-900">{course?.title ?? '课程已下架'}</h2>
                <span class="rounded-md border px-2 py-0.5 text-xs font-medium {statusStyles[application.status]}">{applicationStatusLabels[application.status]}</span>
              </div>
              <p class="mt-2 text-xs text-slate-500">申请编号：{application.id} · 提交于 {formatDateTime(application.createdAt)}</p>
            </div>
            {#if editable && application.status !== 'cancelled'}
              <button class="btn-secondary shrink-0" onclick={() => { editingId = application.id; savedNotice = false; }}><AppIcon name="edit" size={16} />修改</button>
            {:else}
              <span class="text-sm text-slate-400">修改已关闭</span>
            {/if}
          </div>
          <div class="mt-4 grid gap-2 border-t border-slate-100 pt-3 text-sm text-slate-600 sm:grid-cols-2">
            <p><span class="text-slate-400">学习方式：</span>{modeLabels[application.mode]}</p>
            <p><span class="text-slate-400">学习安排：</span>{getSessionText(application)}</p>
          </div>
        </article>
      {/each}
    </section>
  {:else}
    <div class="mt-5"><EmptyState title="没有符合条件的申请" description="可以切换申请状态，或报名一门课程。" actionLabel="查看课程" actionHref="/" /></div>
  {/if}

  <aside class="mt-6 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
    <p class="font-medium text-slate-800">修改规则</p>
    <p class="mt-1">课程和申请编号不可修改；切换线下场次时会再次检查剩余名额。</p>
  </aside>
  {/if}

  {#if editingApplication && editingCourse}
    <div class="fixed inset-0 z-50 overflow-y-auto bg-slate-950/40 px-4 py-6 sm:py-10" role="presentation">
      <div class="mx-auto max-w-3xl"><ApplicationEditor application={editingApplication} course={editingCourse} onSaved={finishEdit} onCancel={() => (editingId = null)} /></div>
    </div>
  {/if}
</main>

<style>
  .filter-active { border-color: #0f766e; background: #f0fdfa; color: #0f766e; }
</style>
