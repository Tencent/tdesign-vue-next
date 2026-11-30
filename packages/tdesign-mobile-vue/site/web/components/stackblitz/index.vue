<template>
  <td-tooltip trigger-type="hover">
    <form ref="formRef" method="post" action="https://stackblitz.com/run" target="_blank" @click="submit">
      <input type="hidden" name="project[files][src/demo.vue]" :value="code" />
      <input type="hidden" name="project[files][src/index.css]" :value="styleContent" />
      <input type="hidden" name="project[files][src/main.js]" :value="mainJsContent" />
      <input type="hidden" name="project[files][index.html]" :value="htmlContent" />
      <input type="hidden" name="project[files][package.json]" :value="packageJSONContent" />
      <input type="hidden" name="project[files][vite.config.js]" :value="viteConfigContent" />
      <input type="hidden" name="project[files][.stackblitzrc]" :value="stackblitzRc" />
      <input type="hidden" name="project[template]" value="node" />

      <div class="action-online">
        <svg viewBox="0 0 28 28" height="20">
          <path
            fill="currentColor"
            d="M12.747 16.273h-7.46L18.925 1.5l-3.671 10.227h7.46L9.075 26.5l3.671-10.227z"
          ></path>
        </svg>
      </div>
    </form>
    <span slot="content">在 Stackblitz 中打开</span>
  </td-tooltip>
</template>

<script>
import { defineComponent, ref } from 'vue';
import {
  htmlContent,
  mainJsContent,
  styleContent,
  packageJSONContent,
  stackblitzRc,
  viteConfigContent,
} from './content';

export default defineComponent({
  name: 'Stackblitz',
  props: {
    code: String,
    demoName: String,
    componentName: String,
  },

  setup() {
    const data = {
      htmlContent,
      mainJsContent,
      styleContent,
      stackblitzRc,
      viteConfigContent,
      packageJSONContent,
    };
    const match = window.location.hostname.match(/preview-pr-(\d+)-tdesign-mobile-vue.surge.sh/);
    if (match) {
      const packageJSON = JSON.parse(packageJSONContent);
      packageJSON.dependencies[
        'tdesign-mobile-vue'
      ] = `https://pkg.pr.new/Tencent/tdesign-mobile-vue/tdesign-mobile-vue@${match[1]}`;
      data.packageJSONContent = JSON.stringify(packageJSON, null, 2);
    }
    const formRef = ref(null);

    const submit = () => {
      formRef.value.submit();
    };

    return { ...data, formRef, submit };
  },
});
</script>
