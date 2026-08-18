<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import { applicationStore } from '$lib/stores/application-store.svelte';
  import { formatDate, getSessionSeats, isRegistrationOpen } from '$lib/utils/application';
  import type { Course } from '$lib/types';

  let { course }: { course: Course } = $props();
  let availableSeats = $derived.by(() => {
    applicationStore.sessionVersion;
    return (course.sessions ?? []).reduce((total, session) => total + getSessionSeats(session), 0);
  });
  let open = $derived(isRegistrationOpen(course));
</script>

<article class="surface flex h-full flex-col p-5">
  <h2 class="text-lg font-bold text-slate-900">{course.title}</h2>
  <p class="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>

  <div class="mt-4 space-y-2 border-y border-slate-100 py-3 text-sm text-slate-600">
    <p class="flex items-center gap-2"><AppIcon name="calendar" size={17} />{formatDate(course.startAt, { month: 'long', day: 'numeric' })} · {new Date(course.startAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })} 开课</p>
    <p class="flex items-center gap-2"><AppIcon name={course.modes.includes('offline') ? 'location' : 'video'} size={17} />{course.modes.length === 2 ? '可选线上或线下' : '仅支持线上学习'}</p>
  </div>

  <div class="mt-4 flex items-center justify-between gap-3">
    <p class="text-xs text-slate-500">
      {#if course.modes.includes('offline')}
        剩余 {availableSeats} 个线下名额
      {:else}
        截止 {formatDate(course.registrationDeadline, { month: 'numeric', day: 'numeric' })}
      {/if}
    </p>
    {#if open}
      <a class="btn-primary shrink-0" href={'/apply/' + course.id}>报名 <AppIcon name="arrow-right" size={16} /></a>
    {:else}
      <span class="text-sm text-slate-400">报名已截止</span>
    {/if}
  </div>
</article>
