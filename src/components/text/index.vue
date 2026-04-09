<template>
    <div class="text-view" :style="{
        textAlign: option.align,
        textIndent: option.align === 'center' ? '0' : '2em',
        fontWeight: option.bold ? '600' : 'normal',
        fontSize: option.fontSize + 'px',
        color: option.fontColor,
        lineHeight: '1.6',
        marginBottom: '16px'
    }">
        {{ option.content }}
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
.text-view {
    transition: all 0.3s ease;
    
    &:hover {
        transform: translateY(-1px);
    }
}
</style>