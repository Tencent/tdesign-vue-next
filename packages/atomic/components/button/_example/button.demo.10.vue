<script setup lang="ts">
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <Button as="div">div</Button>
    <Button as="a">a</Button>
    <Button as="a" href="#">a:href</Button>
  </div>
</template>
