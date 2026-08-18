<script lang="ts">
  let {
    name = 'arrow-right',
    size = 20,
    strokeWidth = 1.8
  }: {
    name?:
    | 'arrow-right'
    | 'arrow-left'
    | 'arrow-up-right'
    | 'check'
    | 'chevron-right'
    | 'clock'
    | 'calendar'
    | 'location'
    | 'video'
    | 'users'
    | 'edit'
    | 'chart'
    | 'book'
    | 'sparkle'
    | 'menu'
    | 'close'
    | 'warning'
    | 'mail'
    | 'phone'
    | 'building'
    | 'user'
    | 'info';
    size?: number;
    strokeWidth?: number;
  } = $props();
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width={strokeWidth}
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if name === 'arrow-right'}
    <path d="M5 12h14M13 6l6 6-6 6" />
  {:else if name === 'arrow-left'}
    <path d="M19 12H5m6 6-6-6 6-6" />
  {:else if name === 'arrow-up-right'}
    <path d="M7 17 17 7M8 7h9v9" />
  {:else if name === 'check'}
    <path d="m5 12 4.2 4.2L19 6.5" />
  {:else if name === 'chevron-right'}
    <path d="m9 18 6-6-6-6" />
  {:else if name === 'clock'}
    <circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.4 2" />
  {:else if name === 'calendar'}
    <rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
  {:else if name === 'location'}
    <path d="M20 10.3c0 5.4-8 10.2-8 10.2S4 15.7 4 10.3a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" />
  {:else if name === 'video'}
    <rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" />
  {:else if name === 'users'}
    <path d="M16 20v-1.7c0-2.2-1.8-4-4-4H7c-2.2 0-4 1.8-4 4V20M9.5 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 4.3a3.3 3.3 0 0 1 0 6.4M21 20v-1.6a4 4 0 0 0-2.8-3.8" />
  {:else if name === 'edit'}
    <path d="M13.5 5.5 18.5 10.5M4 20l4.2-1 10.4-10.4a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" />
  {:else if name === 'chart'}
    <path d="M4 19V5M4 19h16M8 16v-4M12 16V7M16 16v-6" />
  {:else if name === 'book'}
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM4 19a2.5 2.5 0 0 1 2.5-2.5H20" />
  {:else if name === 'sparkle'}
    <path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
  {:else if name === 'menu'}
    <path d="M4 7h16M4 12h16M4 17h16" />
  {:else if name === 'close'}
    <path d="m6 6 12 12M18 6 6 18" />
  {:else if name === 'warning'}
    <path d="M10.4 4.2 2.8 17.4A2 2 0 0 0 4.5 20h15a2 2 0 0 0 1.7-2.6L13.6 4.2a1.8 1.8 0 0 0-3.2 0Z" /><path d="M12 9v4M12 16.5v.1" />
  {:else if name === 'mail'}
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
  {:else if name === 'phone'}
    <path d="M7.5 3.5 5.3 4.6a2 2 0 0 0-1 2.3c1.6 6.3 6.5 11.2 12.8 12.8a2 2 0 0 0 2.3-1l1.1-2.2-4.1-2.1-1.3 1.3a12.2 12.2 0 0 1-6.7-6.7l1.3-1.3-2.2-4.2Z" />
  {:else if name === 'building'}
    <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M8 7h2M8 11h2M14 7h2M14 11h2M8 21v-5h4v5" />
  {:else if name === 'user'}
    <circle cx="12" cy="8" r="3.5" /><path d="M4 21c.8-4 3.5-6 8-6s7.2 2 8 6" />
  {:else if name === 'info'}
    <circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" />
  {/if}
</svg>
