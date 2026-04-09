<template>
    <select :value="value" @change="doit($event)">
        <option v-for="(item, index) in option" :key="index" :value="item.value">{{ item.label }}</option>
    </select>
</template>
<script setup lang="ts">
let emit = defineEmits(["change"])

defineProps({
    option: {
        type: Object
    },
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
select {
    border: 1px solid #555555;
    height: 30px;
    border-radius: 5px;
    padding: 0 5px;
}
</style>