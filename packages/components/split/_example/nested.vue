<template>
  <div class="split-demo">
    <t-split direction="vertical">
      <t-split-panel default-size="50%">
        <t-split>
          <t-split-panel>
            <div class="split-demo__panel">Top Left</div>
          </t-split-panel>
          <t-split-panel>
            <div class="split-demo__panel">Top Right</div>
          </t-split-panel>
        </t-split>
      </t-split-panel>
      <t-split-panel>
        <div class="split-demo__panel">Bottom</div>
      </t-split-panel>
    </t-split>
  </div>
</template>

<style scoped>
.split-demo {
  width: 100%;
  height: 280px;
  border: 1px solid var(--td-component-border);
}

.split-demo__panel {
  display: flex;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 24px;
  color: var(--td-text-color-primary);
  background: var(--td-bg-color-container);
}
</style>
