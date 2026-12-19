<script setup lang="ts">
import { Button, Spinner } from '@tdesign/vue';
</script>

<template>
  <main class="flex flex-col gap-6 p-8">
    <section class="flex flex-wrap items-center gap-4">
      <Button theme="primary">填充按钮</Button>
      <Button variant="outline">描边按钮</Button>
      <Button variant="dashed">虚框按钮</Button>
      <Button variant="text">文字按钮</Button>
      <Button theme="danger" variant="outline" ghost>幽灵按钮</Button>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <Button size="small">小按钮</Button>
      <Button>中按钮</Button>
      <Button size="large">大按钮</Button>
      <Button shape="round" theme="primary">圆角按钮</Button>
      <Button block theme="primary">块级按钮</Button>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <Button disabled>禁用按钮</Button>
      <Button loading theme="primary">加载按钮</Button>
      <Button href="https://tdesign.tencent.com" tag="a">链接按钮</Button>
    </section>

    <section class="flex items-center gap-4">
      <span>Spinner：</span>
      <Spinner />
      <Spinner label="后台处理中" />
    </section>
  </main>
</template>
