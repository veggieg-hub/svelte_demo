<script lang="ts">
  import AppIcon from "$lib/components/AppIcon.svelte";
    import type { ApplicationDraft } from "$lib/types";
  let { submittedApplicationId ,draft}:{ submittedApplicationId: string; draft: ApplicationDraft } = $props();
</script>

<main class="page-shell">
  <section class="surface mx-auto max-w-2xl p-8 text-center">
    <div
      class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-100 text-teal-700"
    >
      <AppIcon name="check" size={28} strokeWidth={2.4} />
    </div>
    <h1 class="mt-5 text-2xl font-bold text-slate-900">报名提交成功</h1>
    <p class="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
      申请编号：<strong class="font-semibold text-slate-800"
        >{submittedApplicationId}</strong
      >。审核结果会发送到 {draft.applicant
        .email}，也可以在“我的申请”中查看或修改。
    </p>
    <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <a class="btn-primary" href="/applications"
        >查看我的申请 <AppIcon name="arrow-right" size={17} /></a
      >
      <a class="btn-secondary" href="/">继续浏览课程</a>
    </div>
  </section>
</main>
