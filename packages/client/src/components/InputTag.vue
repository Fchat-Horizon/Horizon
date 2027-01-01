<template>
  <div
    class="vue-input-tag-wrapper"
    :class="{ 'read-only': readOnly }"
    @click="focusInput"
  >
    <span v-for="(tag, index) in value" :key="index" class="input-tag">
      <span>{{ tag }}</span>
      <a
        v-if="!readOnly"
        class="remove"
        @click.prevent.stop="remove(index)"
      ></a>
    </span>
    <input
      v-if="!readOnly"
      ref="input"
      :placeholder="placeholder"
      type="text"
      class="new-tag"
      @keydown="onKeydown"
      @beforeinput="onBeforeInput"
      @input="onTextInput"
      @compositionstart="composing = true"
      @compositionend="onCompositionEnd"
      @blur="onBlur"
    />
  </div>
</template>

<script lang="ts">
  import { defineComponent, PropType } from 'vue';

  export default defineComponent({
    name: 'InputTag',
    props: {
      value: {
        type: Array as PropType<ReadonlyArray<string>>,
        default: () => []
      },
      placeholder: {
        type: String,
        default: ''
      },
      readOnly: {
        type: Boolean,
        default: false
      },
      /** Each character in this string separates tags. */
      separators: {
        type: String,
        default: ','
      }
    },
    emits: ['input'],
    data() {
      return { composing: false };
    },
    methods: {
      inputEl(): HTMLInputElement | undefined {
        return this.$refs['input'] as HTMLInputElement | undefined;
      },
      focusInput(): void {
        this.inputEl()?.focus();
      },
      onKeydown(e: KeyboardEvent): void {
        if (e.isComposing) return;
        // Without a new tag, Enter does nothing and Tab moves focus as usual.
        if ((e.key === 'Enter' || e.key === 'Tab') && this.addTags(true))
          e.preventDefault();
      },
      /**
       * Removes the last tag on Backspace in an empty field. beforeinput fires
       * for Backspace even when the field is empty, whatever key code the
       * keyboard sends.
       */
      onBeforeInput(event: Event): void {
        const e = event as InputEvent;
        if (
          e.inputType === 'deleteContentBackward' &&
          !e.isComposing &&
          this.inputEl()!.value === '' &&
          this.value.length > 0
        )
          this.$emit('input', this.value.slice(0, -1));
      },
      onTextInput(e: Event): void {
        if (!this.composing && !(e as InputEvent).isComposing)
          this.addTags(false);
      },
      onCompositionEnd(): void {
        this.composing = false;
        this.addTags(false);
      },
      onBlur(): void {
        // Leaving the field ends any composition, even without a compositionend event.
        // we have to use these events for the mobile build
        this.composing = false;
        this.addTags(true);
      },
      /**
       * Turns the text in the field into tags, split on the separators; empty
       * and duplicate tags are dropped.
       * @param all Whether to take all of the text. Without it, the text after
       * the last separator is still being typed and stays in the field.
       * @returns Whether a tag was added.
       */
      addTags(all: boolean): boolean {
        const input = this.inputEl();
        if (!input) return false;
        const parts = [''];
        for (const c of input.value)
          if (this.separators.includes(c)) parts.push('');
          else parts[parts.length - 1] += c;
        const rest = all ? '' : parts.pop()!;
        if (parts.length === 0) return false;

        const tags = [...this.value];
        for (const part of parts) {
          const tag = part.trim();
          if (tag && !tags.includes(tag)) tags.push(tag);
        }
        const added = tags.length > this.value.length;
        // nothing new (empty or a duplicate), so keep the text around to fix it
        // and let the key do its default thing, e.g. tab still moves focus

        //example: User types a tag, saves it and then presses the tab key.
        // so the tab key now behaves normally again.
        if (all && !added) return false;

        input.value = rest.trimStart();
        if (added) this.$emit('input', tags);
        return added;
      },
      remove(index: number): void {
        this.$emit(
          'input',
          this.value.filter((_, i) => i !== index)
        );
      }
    }
  });
</script>

<style>
  .vue-input-tag-wrapper {
    background-color: #fff;
    border: 1px solid #ccc;
    overflow: hidden;
    padding-left: 4px;
    padding-top: 4px;
    cursor: text;
    text-align: left;
    -webkit-appearance: textfield;
    display: flex;
    flex-wrap: wrap;
  }

  .vue-input-tag-wrapper .input-tag {
    background-color: #cde69c;
    border-radius: 2px;
    border: 1px solid #a5d24a;
    color: #638421;
    display: inline-block;
    font-size: 13px;
    font-weight: 400;
    margin-bottom: 4px;
    margin-right: 4px;
    padding: 3px;
  }

  .vue-input-tag-wrapper .input-tag .remove {
    cursor: pointer;
    font-weight: 700;
    color: #638421;
  }

  .vue-input-tag-wrapper .input-tag .remove:hover {
    text-decoration: none;
  }

  .vue-input-tag-wrapper .input-tag .remove:empty:before {
    content: ' x';
  }

  .vue-input-tag-wrapper .new-tag {
    background: transparent;
    border: 0;
    color: #777;
    font-size: 13px;
    font-weight: 400;
    margin-bottom: 6px;
    margin-top: 1px;
    outline: none;
    padding: 4px;
    padding-left: 0;
    flex-grow: 1;
  }

  .vue-input-tag-wrapper.read-only {
    cursor: default;
  }
</style>
