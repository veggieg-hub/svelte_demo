<script lang="ts">
  import AppIcon from "$lib/components/AppIcon.svelte";
</script>

<main class="page-shell">
  <section class="surface mx-auto max-w-xl p-8 text-center">
    <span
      class="mx-auto grid h-12 w-12 place-items-center rounded-md bg-rose-50 text-rose-600"
      ><AppIcon name="warning" size={24} /></span
    >
    <h1 class="mt-4 text-2xl font-bold text-slate-900">没有找到这门课程</h1>
    <p class="mt-2 text-sm text-slate-500">
      课程可能已下架，或链接地址不正确。
    </p>
    <a class="btn-primary mt-6" href="/"
      >返回课程列表 <AppIcon name="arrow-right" size={17} /></a
    >
  </section>
</main>
