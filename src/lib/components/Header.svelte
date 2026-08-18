<script lang="ts">
  import AppIcon from '$lib/components/AppIcon.svelte';
  import Brand from '$lib/components/Brand.svelte';

  let menuOpen = $state(false);
  let currentPath = $derived(typeof window === 'undefined' ? '/' : window.location.pathname);

  const links = [
    { href: '/', label: '课程列表', match: (path: string) => path === '/' || path.startsWith('/apply') },
    { href: '/applications', label: '我的申请', match: (path: string) => path.startsWith('/applications') },
    { href: '/analytics', label: '统计报表', match: (path: string) => path.startsWith('/analytics') }
  ];
</script>

<header class="sticky top-0 z-40 border-b border-slate-200 bg-white">
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
    <Brand />
    <nav class="hidden items-center gap-1 md:flex" aria-label="主导航">
      {#each links as link}
        <a href={link.href} class:nav-active={link.match(currentPath)} class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">{link.label}</a>
      {/each}
    </nav>
    <button class="grid h-9 w-9 place-items-center rounded-md text-slate-600 hover:bg-slate-100 md:hidden" onclick={() => (menuOpen = !menuOpen)} aria-label="切换导航菜单" aria-expanded={menuOpen}>
      <AppIcon name={menuOpen ? 'close' : 'menu'} />
    </button>
  </div>

  {#if menuOpen}
    <nav class="border-t border-slate-200 bg-white px-4 py-3 md:hidden" aria-label="移动端主导航">
      <div class="mx-auto grid max-w-6xl gap-1">
        {#each links as link}
          <a href={link.href} class:nav-active={link.match(currentPath)} class="rounded-md px-3 py-2 text-sm font-medium text-slate-600" onclick={() => (menuOpen = false)}>{link.label}</a>
        {/each}
      </div>
    </nav>
  {/if}
</header>

<style>
  .nav-active {
    color: #0f766e;
    background: #f0fdfa;
  }
</style>
