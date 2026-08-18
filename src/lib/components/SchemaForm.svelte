<script lang="ts">
  import type { FormFieldSchema } from '$lib/types';

  let {
    fields = [],
    values = $bindable(),
    errors = {},
    isEdit=false
  }: {
    fields?: FormFieldSchema[];
    values: Record<string, string>;
    errors?: Record<string, string>;
    isEdit?:boolean
  } = $props();

  const updateValue = (fieldId: string, event: Event) => {
    const target = event.currentTarget as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    values[fieldId] = target.value;
  };

  const selectOption = (fieldId: string, value: string) => {
    values[fieldId] = value;
  };
</script>

<div class="grid gap-x-5 gap-y-4 sm:grid-cols-2">
  {#each fields as field}
    <label class={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
      <span class="label">
        {field.label}
        {#if field.required}<span class="ml-1 text-rose-500">*</span>{/if}
      </span>

      {#if field.type === 'select'}
        <select class:field-error={errors[field.id]} class="field" value={values[field.id] ?? ''} onchange={(event) => updateValue(field.id, event)} aria-invalid={Boolean(errors[field.id])}>
          <option value="">请选择</option>
          {#each field.options ?? [] as option}<option value={option.value}>{option.label}</option>{/each}
        </select>
      {:else if field.type === 'radio'}
        <span class="flex flex-wrap gap-2">
          {#each field.options ?? [] as option}
            <label class:radio-selected={values[field.id] === option.value} class="cursor-pointer rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input class="sr-only" type="radio" name={field.id} value={option.value} checked={values[field.id] === option.value} onchange={() => selectOption(field.id, option.value)} />
              {option.label}
            </label>
          {/each}
        </span>
      {:else if field.type === 'textarea'}
        <textarea class:field-error={errors[field.id]} class="field min-h-24 resize-y" value={values[field.id] ?? ''} oninput={(event) => updateValue(field.id, event)} placeholder={field.placeholder} aria-invalid={Boolean(errors[field.id])}></textarea>
      {:else}
        <input class:field-error={errors[field.id]} disabled={!field.canEdit &&isEdit} class="field " type={field.inputType ?? 'text'} value={values[field.id] ?? ''} oninput={(event) => updateValue(field.id, event)} placeholder={field.placeholder} aria-invalid={Boolean(errors[field.id])} />
      {/if}

      {#if field.helpText}<span class="mt-1 block text-xs text-slate-500">{field.helpText}</span>{/if}
      {#if errors[field.id]}<span class="mt-1 block text-xs text-rose-600">{errors[field.id]}</span>{/if}
    </label>
  {/each}
</div>

<style>
  .radio-selected { border-color: #0f766e; background: #f0fdfa; color: #0f766e; }
  input:disabled{
    background-color: #ccc;
    cursor: not-allowed ;
  }
</style>
