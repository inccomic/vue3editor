<template>
    <div class="vue3editor addItem-view">
        <div class="content">
            <div class="title">
                新增元素
            </div>
            <fieldset>
                <legend>
                    <div :class="{
                        active: currentItem.name === name
                    }" class="btn" v-for="(item, name) in option" :key="name" @click="changeItem(name)">
                        {{ item.name }}
                    </div>
                </legend>
                <div class="config">
                    <div class="item" v-for="(item, index) in option[currentItem.name].config" :key="index">
                        <div class="label">
                            {{ item.label }}:
                        </div>
                        <component :is="options[item.type]" :value="currentItem.option[item.name]" :option="item.option"
                            @change="(value: any) => currentItem.option[item.name] = value"></component>
                    </div>
                </div>
            </fieldset>
            <div class="btn-view">
                <button class="btn cancel" @click="params.callback()">取消</button>
                <button class="btn submit" @click="params.callback(currentItem)">确定</button>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { reactive } from "vue"
import option from "../components/option"
import options from "../options/index"

defineProps({
    params: {
        type: Object,
        default: {}
    }
})

let currentItem = reactive({
    name: "",
    option: {},
    children: []
})
function changeItem(name: string) {
    currentItem.name = name
    currentItem.option = {}
    for (let item of option[name].config) {
        currentItem.option[item.name] = item.default
    }
}
changeItem("flow")
</script>
<style lang="scss" scoped>
.addItem-view {
position: fixed;
left: 0;
top: 0;
width: 100vw;
height: 100vh;
background-color: rgba(0, 0, 0, 0.5);
display: flex;
align-items: center;
justify-content: center;
backdrop-filter: blur(4px);
z-index: 1000;

&>.content {
    background-color: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    min-width: 350px;
    max-width: 500px;
    animation: fadeIn 0.3s ease-out;

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95) translateY(-10px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    &>.title {
        text-align: center;
        font-weight: 600;
        line-height: 50px;
        font-size: 24px;
        color: #2c3e50;
        margin-bottom: 10px;
    }

    &>fieldset {
        width: 100%;
        border-radius: 8px;
        border: 1px solid #e9ecef;
        padding: 15px;
        margin-bottom: 20px;

        &>legend {
            display: flex;
            padding: 0 10px;

            &>.btn {
                position: relative;
                line-height: 28px;
                font-weight: 500;
                font-size: 15px;
                cursor: pointer;
                color: #6c757d;
                padding: 0 12px;
                border-radius: 6px;
                transition: all 0.2s ease;

                &:hover {
                    background-color: #f8f9fa;
                }

                &.active {
                    color: #007bff;
                    background-color: rgba(0, 123, 255, 0.1);
                    font-weight: 600;
                }

                &:not(:last-child) {
                    margin-right: 8px;
                }
            }
        }

        &>.config {
            &>.item {
                display: flex;
                align-items: center;
                margin-top: 12px;
                padding: 8px 0;

                &>.label {
                    padding-right: 12px;
                    font-size: 14px;
                    font-weight: 500;
                    color: #495057;
                    min-width: 80px;
                }
            }
        }
    }

    &>.btn-view {
        text-align: center;
        margin-top: 20px;
        display: flex;
        justify-content: center;
        gap: 15px;

        &>.btn {
            padding: 10px 25px;
            border: none;
            border-radius: 8px;
            color: white;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.2s ease;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }

            &:active {
                transform: translateY(0);
            }

            &.cancel {
                background-color: #6c757d;

                &:hover {
                    background-color: #5a6268;
                }
            }

            &.submit {
                background-color: #007bff;

                &:hover {
                    background-color: #0069d9;
                }
            }
        }
    }
}
}
</style>