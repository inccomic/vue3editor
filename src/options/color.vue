<template>
    <input type="color" :value="value" @input="doit($event)">
</template>
<script setup lang="ts">
let emit = defineEmits(["change"])

defineProps({
    value: {
        type: String,
        default: ""
    }
})

function doit(event: any) {
    emit("change", event.target?.value)
}
</script>
<style lang="scss" scoped>
input {
    padding: 0;
    border: none;
    background: transparent;
    width: 30px;
    height: 30px;
    cursor: pointer;
}
</style>