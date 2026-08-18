<script lang="ts">
  import { onMount } from 'svelte';
  import AppIcon from '$lib/components/AppIcon.svelte';
  import CourseCard from '$lib/components/CourseCard.svelte';
  import { getCourses } from '$lib/services/course-api';
  import type { Course } from '$lib/types';

  let courses = $state<Course[]>([]);
  let loading = $state(true);
  let loadError = $state('');
  onMount(async () => {
    try {
      courses = await getCourses();
    } catch {
      loadError = '课程加载失败，请刷新后重试。';
    } finally {
      loading = false;
    }
  });
</script>

<svelte:head>
  <title>课程列表</title>
</svelte:head>

<main class="page-shell">
  <div class="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">培训课程</h1>
      <p class="mt-2 text-sm text-slate-600">选择课程后填写报名信息，线下课程需要再选择场次。</p>
    </div>
    <a class="btn-secondary w-fit" href="/analytics">查看统计 <AppIcon name="chart" size={17} /></a>
  </div>

  {#if loading}
    <section class="surface mt-6 p-8 text-center text-sm text-slate-500">正在加载课程...</section>
  {:else if loadError}
    <section class="surface mt-6 p-8 text-center text-sm text-rose-600">{loadError}</section>
  {:else}
    <div class="mt-6 grid gap-4 md:grid-cols-2">
      {#each courses as course}
        <CourseCard {course} />
      {/each}
    </div>

    <aside class="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
      <p>开课前 24 小时以前，可以在“我的申请”中修改信息。</p>
      <a class="inline-flex items-center gap-1 text-teal-700 hover:text-teal-800" href="/applications">查看我的申请 <AppIcon name="arrow-right" size={16} /></a>
    </aside>
  {/if}
</main>
