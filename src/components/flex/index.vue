<template>
    <div class="flex-view" :style="{
        justifyContent: horizontal[option.horizontal],
        alignItems: vertical[option.vertical]
    }">
        <slot></slot>
    </div>
</template>
<script setup lang="ts">

let horizontal = {
    "left": "flex-start",
    "center": "center",
    "right": "flex-end"
}

let vertical = {
    "top": "flex-start",
    "center": "center",
    "bottom": "flex-end"
}

defineProps({
    option: {
        type: Object,
        default: {}
    }
})

</script>
<style lang="scss" scoped>
.flex-view {
    display: flex;
}
</style>