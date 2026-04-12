<template>
  <div class="diary-container">
    <div class="diary-header">
      <img src="@/assets/img/heart.png" alt="">
      <h1>情绪日记</h1>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style lang="scss" scoped>
.diary-container {
  width: 100%;
  height: calc(100vh - 60px);
  .diary-header {
    color: #fff;
    background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    padding: 48px;
    display: flex;
    align-items: center;
    gap: 12px;
    img {
      width: 60px;
      height: 60px;
    }
    h1 {
      font-size: 32px;
      font-weight: bold;
    }
  }
}

</style>  