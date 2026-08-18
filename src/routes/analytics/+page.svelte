<script lang="ts">
  import EChart from '$lib/components/EChart.svelte';
  import { courses, getCourse } from '$lib/data/courses';
  import { applicationStore } from '$lib/stores/application-store.svelte';
  import { getCourseRegistrations, getDashboardSummary, getModeDistribution, getStatusDistribution } from '$lib/utils/analytics';
  import { getSessionSeats } from '$lib/utils/application';
  import { applicationStatusLabels, modeLabels, type ApplicationStatus } from '$lib/types';

  let applications = $derived(applicationStore.all);
  let summary = $derived(getDashboardSummary(applications));
  let statusDistribution = $derived(getStatusDistribution(applications, applicationStatusLabels));
  let modeDistribution = $derived(getModeDistribution(applications, modeLabels));
  let courseRegistrations = $derived(getCourseRegistrations(courses, applications));
  let selectedCourseId = $state('all');
  let tableApplications = $derived(selectedCourseId === 'all' ? applications : applications.filter((application) => application.courseId === selectedCourseId));

  const statusStyles: Record<ApplicationStatus, string> = {
    confirmed: 'bg-emerald-50 text-emerald-700', pending: 'bg-amber-50 text-amber-700', waitlisted: 'bg-violet-50 text-violet-700', cancelled: 'bg-slate-100 text-slate-500'
  };
  const statusColors = ['#10b981', '#f59e0b', '#8b5cf6', '#94a3b8'];
  let statusLegendItems = $derived(statusDistribution.map((item, index) => ({ ...item, color: statusColors[index] })));

  let statusOption = $derived({
    tooltip: { trigger: 'item', formatter: '{b}<br/>{c} 人（{d}%）' },
    series: [{ type: 'pie', radius: ['45%', '70%'], center: ['50%', '52%'], label: { show: false }, data: statusLegendItems.map((item) => ({ name: item.label, value: item.value, itemStyle: { color: item.color } })) }]
  });

  let modeOption = $derived({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 8, right: 20, top: 16, bottom: 16, containLabel: true },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#e2e8f0' } } },
    yAxis: { type: 'category', data: modeDistribution.map((item) => item.label), axisTick: { show: false }, axisLine: { show: false } },
    series: [{ type: 'bar', data: modeDistribution.map((item) => ({ value: item.value, itemStyle: { color: '#0f766e' } })), label: { show: true, position: 'right' } }]
  });

  let courseOption = $derived({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 8, right: 20, top: 16, bottom: 16, containLabel: true },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#e2e8f0' } } },
    yAxis: { type: 'category', data: courseRegistrations.map((item) => item.course.shortTitle), axisTick: { show: false }, axisLine: { show: false } },
    series: [{ type: 'bar', data: courseRegistrations.map((item) => ({ value: item.count, itemStyle: { color: '#0f766e' } })), label: { show: true, position: 'right' } }]
  });
</script>

<svelte:head><title>统计报表</title></svelte:head>

<main class="page-shell">
  <div class="border-b border-slate-200 pb-5">
    <h1 class="text-2xl font-bold text-slate-900">统计报表</h1>
    <p class="mt-2 text-sm text-slate-600">数据来自本地 mock 请求返回的申请记录。</p>
  </div>

  {#if applicationStore.loading}
    <section class="surface mt-5 p-8 text-center text-sm text-slate-500">正在读取统计数据...</section>
  {:else}
    {#if applicationStore.message}<p class="mt-5 text-sm text-rose-600">{applicationStore.message}</p>{/if}
  <section class="mt-5 grid gap-3 sm:grid-cols-3">
    <article class="surface p-4"><p class="text-2xl font-bold text-slate-900">{summary.total}</p><p class="mt-1 text-sm text-slate-600">申请总数</p></article>
    <article class="surface p-4"><p class="text-2xl font-bold text-slate-900">{summary.confirmed}</p><p class="mt-1 text-sm text-slate-600">已确认</p></article>
    <article class="surface p-4"><p class="text-2xl font-bold text-slate-900">{summary.offline}</p><p class="mt-1 text-sm text-slate-600">线下申请</p></article>
  </section>

  <section class="mt-5 grid gap-4 lg:grid-cols-2">
    <article class="surface p-4">
      <h2 class="font-semibold text-slate-800">申请状态</h2>
      <div class="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600" aria-label="申请状态颜色说明">
        {#each statusLegendItems as item}
          <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm" style:background-color={item.color}></span>{item.label} <strong class="font-semibold text-slate-800">{item.value}</strong></span>
        {/each}
      </div>
      <div class="mt-2"><EChart option={statusOption} height={220} ariaLabel="申请状态饼图" /></div>
    </article>
    <article class="surface p-4"><h2 class="font-semibold text-slate-800">学习方式</h2><div class="mt-3"><EChart option={modeOption} height={240} ariaLabel="学习方式柱状图" /></div></article>
  </section>

  <section class="mt-4 grid gap-4 lg:grid-cols-2">
    <article class="surface p-4"><h2 class="font-semibold text-slate-800">课程申请人数</h2><div class="mt-3"><EChart option={courseOption} height={220} ariaLabel="课程申请人数柱状图" /></div></article>
    <article class="surface p-4"><h2 class="font-semibold text-slate-800">线下场次名额</h2><div class="mt-3 divide-y divide-slate-100">{#each courses.flatMap((course) => (course.sessions ?? []).map((session) => ({ course, session }))) as item}<div class="flex items-center justify-between gap-3 py-3 text-sm"><span>{item.session.location}</span><span class:full={getSessionSeats(item.session) === 0} class="rounded-md bg-teal-50 px-2 py-1 text-xs text-teal-700">剩余 {getSessionSeats(item.session)} / {item.session.capacity}</span></div>{/each}</div></article>
  </section>

  <section class="surface mt-4 overflow-hidden">
    <div class="flex flex-col justify-between gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center">
      <h2 class="font-semibold text-slate-800">申请明细</h2>
      <label><span class="sr-only">筛选课程</span><select class="field py-2 text-sm" bind:value={selectedCourseId}><option value="all">全部课程</option>{#each courses as course}<option value={course.id}>{course.shortTitle}</option>{/each}</select></label>
    </div>
    <div class="overflow-x-auto"><table class="w-full min-w-[620px] text-left text-sm"><thead class="bg-slate-50 text-xs text-slate-500"><tr><th class="px-4 py-3">申请人</th><th class="px-4 py-3">课程</th><th class="px-4 py-3">学习方式</th><th class="px-4 py-3">状态</th><th class="px-4 py-3">提交时间</th></tr></thead><tbody class="divide-y divide-slate-100">{#each tableApplications as application}<tr class="text-slate-600"><td class="px-4 py-3">{application.applicant.name}<span class="block text-xs text-slate-400">{application.applicant.department}</span></td><td class="px-4 py-3">{getCourse(application.courseId)?.shortTitle}</td><td class="px-4 py-3">{modeLabels[application.mode]}</td><td class="px-4 py-3"><span class="rounded-md px-2 py-1 text-xs {statusStyles[application.status]}">{applicationStatusLabels[application.status]}</span></td><td class="px-4 py-3 text-slate-500">{new Date(application.createdAt).toLocaleDateString('zh-CN')}</td></tr>{/each}</tbody></table></div>
  </section>
  {/if}
</main>

<style>
  .full { background: #fef2f2; color: #be123c; }
</style>
