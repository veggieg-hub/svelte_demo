<script lang="ts">
  let { compact = false }: { compact?: boolean } = $props();
</script>

<a href="/" class="inline-flex items-center gap-2" aria-label="培训报名系统首页">
  <span class="grid h-8 w-8 place-items-center rounded-md bg-teal-700 text-sm font-bold text-white">报</span>
  {#if !compact}
    <span class="text-base font-bold text-slate-900">培训报名系统</span>
  {/if}
</a>
