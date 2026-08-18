<script lang="ts">
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';
  import * as echarts from 'echarts/core';
  import { BarChart, PieChart } from 'echarts/charts';
  import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';
  import type { EChartsCoreOption } from 'echarts/core';

  echarts.use([BarChart, PieChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

  let { option, height = 280, ariaLabel = '数据图表' }: { option: EChartsCoreOption; height?: number; ariaLabel?: string } = $props();

  let element: HTMLDivElement;
  let chart: echarts.ECharts | undefined;
  let resizeFrame: number | undefined;
  let lastWidth = 0;
  let lastHeight = 0;

  const resizeChart = () => {
    if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      if (!chart) return;

      const { width, height } = element.getBoundingClientRect();
      if (!width || !height || (width === lastWidth && height === lastHeight)) return;

      lastWidth = width;
      lastHeight = height;
      chart.resize({ width, height });
    });
  };

  onMount(() => {
    if (!browser) return;
    chart = echarts.init(element, undefined, { renderer: 'canvas' });
    chart.setOption(option);

    const resizeObserver = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resizeChart);
    resizeObserver?.observe(element);
    if (!resizeObserver) window.addEventListener('resize', resizeChart);
    resizeChart();

    return () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      if (!resizeObserver) window.removeEventListener('resize', resizeChart);
      resizeObserver?.disconnect();
      chart?.dispose();
    };
  });

  $effect(() => {
    chart?.setOption(option, { notMerge: true });
  });
</script>

<div bind:this={element} class="w-full min-w-0" style:height={`${height}px`} role="img" aria-label={ariaLabel}></div>
