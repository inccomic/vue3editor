<template>
    <div class="flow-view" :style="{
        paddingTop: option.paddingTop + 'px',
        paddingBottom: option.paddingBottom + 'px',
        paddingLeft: option.paddingLeft + 'px',
        paddingRight: option.paddingRight + 'px'
    }">
        <slot></slot>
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
.flow-view {}
</style>