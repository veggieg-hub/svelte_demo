<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';

  let {
    title = '暂时没有内容',
    description = '换个筛选条件试试。',
    actionLabel,
    actionHref
  }: { title?: string; description?: string; actionLabel?: string; actionHref?: string } = $props();
</script>

<div class="surface flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
  <span class="mb-4 grid h-12 w-12 place-items-center rounded-md bg-teal-50 text-teal-700"><AppIcon name="book" size={23} /></span>
  <h2 class="text-lg font-bold text-slate-800">{title}</h2>
  <p class="mt-2 max-w-sm text-sm leading-6 text-slate-500">{description}</p>
  {#if actionLabel && actionHref}
    <a class="btn-primary mt-5" href={actionHref}>{actionLabel}<AppIcon name="arrow-right" size={17} /></a>
  {/if}
</div>
