<script lang="ts">
  import '../app.css';
  import Header from '$lib/components/Header.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <title>培训报名系统</title>
  <meta name="description" content="课程报名和统计报表前端练习" />
</svelte:head>

<Header />
{@render children()}
