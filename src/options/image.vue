<template>
    <div class="image-upload-container">
        <input
            :value="value"
            @input="doit($event)"
            class="image-url-input"
            placeholder="图片URL或选择本地图片"
        >
        <button
            @click="imgRef.click()"
            class="upload-button"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
        </button>
        <input type="file" ref="imgRef" @change="selectImage($event)" accept="image/*" class="file-input" />
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"

let emit = defineEmits(["change"])
let imgRef = ref()

defineProps({
    value: {
        type: String,
        default: ""
    }
})

function doit(event: any) {
    emit("change", event.target?.value)
}

function selectImage(event) {
    if (event.target.files.length > 0) {
        let reader = new FileReader()
        reader.onload = function () {
            emit("change", reader.result)
        }
        reader.readAsDataURL(event.target.files[0])
    }
}

</script>
<style lang="scss" scoped>
.image-upload-container {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
}

.image-url-input {
    flex: 1;
    border: 1px solid #dee2e6;
    height: 38px;
    border-radius: 6px 0 0 6px;
    padding: 0 12px;
    font-size: 14px;
    transition: all 0.2s ease;

    &:focus {
        outline: none;
        border-color: #007bff;
        box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }
}

.upload-button {
    display: flex;
    align-items: center;
    gap: 6px;
    background: linear-gradient(135deg, #007bff, #0056b3);
    color: white;
    border: none;
    height: 38px;
    padding: 0 16px;
    border-radius: 0 6px 6px 0;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    &:hover {
        background: linear-gradient(135deg, #0069d9, #004a99);
        transform: translateY(-1px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }

    &:active {
        transform: translateY(0);
    }

    svg {
        flex-shrink: 0;
    }
}

.file-input {
    display: none;
}

@media (max-width: 480px) {
    .image-upload-container {
        flex-direction: column;
        gap: 8px;
    }
    
    .image-url-input {
        border-radius: 6px;
    }
    
    .upload-button {
        border-radius: 6px;
        width: 100%;
        justify-content: center;
    }
}
</style>