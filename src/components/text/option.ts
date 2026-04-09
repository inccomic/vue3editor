export default {
    name: "文本组件",
    layout: false,
    config: [{
        name: "content",
        label: "内容",
        type: "input",
        default: "请输入文本内容"
    }, {
        name: "align",
        label: "对齐",
        type: "select",
        option: [{
            label: "左对齐",
            value: "left"
        }, {
            label: "居中",
            value: "center"
        }],
        default: "left"
    }, {
        name: "bold",
        label: "是否加粗",
        type: "switch",
        default: false
    }, {
        name: "fontSize",
        label: "文字大小",
        type: "number",
        default: "16"
    }, {
        name: "fontColor",
        label: "文字颜色",
        type: "color",
        default: "#000000"
    }]
}