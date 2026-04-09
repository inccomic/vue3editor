export default {
    name: "弹性盒布局",
    layout: true,
    config: [{
        name: "horizontal",
        label: "水平",
        type: "select",
        option: [{
            label: "左对齐",
            value: "left"
        }, {
            label: "水平居中",
            value: "center"
        }, {
            label: "右对齐",
            value: "right"
        }],
        default: "left"
    }, {
        name: "vertical",
        label: "垂直",
        type: "select",
        option: [{
            label: "上对齐",
            value: "top"
        }, {
            label: "垂直居中",
            value: "center"
        }, {
            label: "下对齐",
            value: "bottom"
        }],
        default: "top"
    }]
}