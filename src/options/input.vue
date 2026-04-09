<template>
    <input type="text" :value="value" @input="doit($event)">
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
    border: 1px solid #555555;
    height: 30px;
    border-radius: 5px;
    padding: 0 5px;
    width: calc(100% - 65px);
}
</style>