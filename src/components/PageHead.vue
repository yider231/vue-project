<template>
  <div class="page-head">
    <p class="page-title">{{ props.title }}</p>
    <div class="action-btn">
      <slot name="buttons"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>

<style lang="scss" scoped>
.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  margin-bottom: 20px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  .page-title {
    font-size: 24px;
    color: #2d3748;
  }
  .action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

</style>