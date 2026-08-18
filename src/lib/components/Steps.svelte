<script lang="ts">
  let { current = 1, items = ['个人信息', '学习安排', '预览确认'] }: { current?: number; items?: string[] } = $props();
</script>

<ol class="grid grid-cols-3 gap-2 sm:gap-4" aria-label="报名进度">
  {#each items as item, index}
    {@const step = index + 1}
    <li class="relative flex min-w-0 flex-col items-center gap-2 text-center">
      {#if index < items.length - 1}
        <span class:connector-active={step < current} class="absolute left-[calc(50%+1rem)] top-4 hidden h-0.5 w-[calc(100%-2rem)] bg-slate-200 sm:block"></span>
      {/if}
      <span class:step-current={step === current} class:step-done={step < current} class="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-md border-2 border-slate-200 bg-white text-xs font-bold text-slate-400">{step < current ? '✓' : step}</span>
      <span class:label-current={step === current} class="text-xs font-semibold text-slate-400 sm:text-sm">{item}</span>
    </li>
  {/each}
</ol>

<style>
  .step-current { border-color: #0f766e; background: #0f766e; color: white; }
  .step-done { border-color: #0f766e; background: #f0fdfa; color: #0f766e; }
  .label-current { color: #0f766e; }
  .connector-active { background: #5eead4; }
</style>
