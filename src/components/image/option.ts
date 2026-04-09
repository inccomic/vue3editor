export default {
    name: "图片",
    layout: false,
    config: [{
        name: "src",
        label: "图片地址",
        type: "image",
        default: ""
    }, {
        name: "width",
        label: "图片宽",
        type: "number",
        default: "400"
    }]
}