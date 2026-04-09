<template>
    <div class="image-view">
        <img :src="option.src" :width="option.width" v-if="option.src" />
        <div v-else class="none" :style="{
            width: option.width + 'px'
        }">
            图片加载失败
        </div>
    </div>
</template>
<script setup lang="ts">

defineProps({
    option: {
        type: Object,
        default: {}
    }
})

</script>
<style lang="scss" scoped>
.image-view {
    font-size: 0;

    &>.none {
        font-size: 12px;
        padding: 10px;
        border: 1px solid rgb(195, 202, 206);
        margin: 10px;
        border-radius: 5px;
        color: rgb(195, 202, 206);
    }
}
</style>