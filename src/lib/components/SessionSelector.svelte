<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import { getSessionSeats, sessionDateLabel } from '$lib/utils/application';
  import type { Session } from '$lib/types';

  let { sessions = [], selectedId = $bindable(''), error = '' }: { sessions?: Session[]; selectedId?: string; error?: string } = $props();
</script>

<fieldset>
  <legend class="text-base font-bold text-slate-800">选择培训地点和时间 <span class="text-rose-500">*</span></legend>
  <p class="mt-1 text-sm leading-6 text-slate-600">每个地点和时段分别限额，满额场次不可报名。</p>

  <div class="mt-4 grid gap-3">
    {#each sessions as session}
      {@const seats = getSessionSeats(session)}
      {@const unavailable = seats === 0}
      <label class:selected={selectedId === session.id} class:unavailable class="relative flex cursor-pointer gap-3 rounded-md border border-slate-200 p-4 transition hover:border-teal-300 hover:bg-teal-50/50">
        <input class="mt-1 h-4 w-4 shrink-0 accent-teal-700" type="radio" name="session" value={session.id} bind:group={selectedId} disabled={unavailable} />
        <span class="min-w-0 flex-1">
          <span class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span class="font-bold text-slate-800">{session.location}</span>
            <span class:full={unavailable} class="rounded-md bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700">{unavailable ? '名额已满' : `剩余 ${seats} 席`}</span>
          </span>
          <span class="mt-2 flex items-center gap-1.5 text-sm text-slate-600"><AppIcon name="calendar" size={15} />{sessionDateLabel(session)}</span>
          <span class="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-slate-400"><span class="mt-0.5"><AppIcon name="location" size={14} /></span>{session.address}</span>
        </span>
      </label>
    {/each}
  </div>
  {#if error}<p class="mt-2 text-xs font-medium text-rose-600">{error}</p>{/if}
</fieldset>

<style>
  .selected { border-color: #0f766e; background: #f0fdfa; }
  .unavailable { cursor: not-allowed; border-color: #f1f5f9; background: #f8fafc; opacity: .68; }
  .full { background: #fef2f2; color: #be123c; }
</style>
