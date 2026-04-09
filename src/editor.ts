import { defineComponent, h, ref, Teleport } from 'vue'
import index from "./components/index"
import option from "./components/option"
import options from "./options/index"
import dialogs from './dialogs/index'

// 对齐缺省默认值
let alignOption = (name: string, optionValue: any) => {
    let defineOption = option[name].config
    for (let optionItem of defineOption) {
        if (!(optionItem.name in optionValue)) {
            optionValue[optionItem.name] = optionItem.default
        }
    }
    return optionValue
}

let vue3editorEditor = defineComponent({
    name: 'vue3editorEditor',
    props: {
        modelValue: {
            type: Object
        }
    },
    setup(props) {

        // 当前选择区域
        let activeKey = ref("")
        let dialogValue = ref()

        let dialogFactory = () => {
            let result: Array<any> = []
            if (dialogValue.value) {
                result.push(h(dialogs[dialogValue.value.name], {
                    params: dialogValue.value.params
                }));
            }
            return result
        }

        let optionValue = ref()
        let configFactory = () => {
            let result: Array<any> = []
            if (optionValue.value) {

                // 当前组件名称
                result = [h("div", {
                    style: {
                        textAlign: "center",
                        backgroundColor: "#f8f9fa",
                        fontSize: "16px",
                        fontWeight: "600",
                        padding: "12px 0",
                        marginBottom: "15px",
                        borderRadius: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                        color: "#495057"
                    }
                }, [optionValue.value.name])]

                let optionModel = ref(optionValue.value.value)
                for (let i = 0; i < optionValue.value.config.length; i++) {
                    let optionItem = optionValue.value.config[i]
                    if (options[optionItem.type]) {
                        result.push(h("div", {
                            style: {
                                display: "flex",
                                marginTop: "10px",
                                alignItems: "center",
                                padding: "8px 12px",
                                backgroundColor: "#ffffff",
                                borderRadius: "6px",
                                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                                marginBottom: "5px"
                            }
                        }, [h("div", {
                            style: {
                                paddingRight: "10px",
                                fontSize: "14px",
                                fontWeight: "500",
                                whiteSpace: "nowrap",
                                color: "#495057",
                                minWidth: "80px"
                            }
                        }, [optionItem.label] + ":"), h("div", {
                            style: {
                                flex: 1
                            }
                        }, [h(options[optionItem.type], {
                            value: optionModel.value[optionItem.name],
                            option: optionItem.option,
                            onChange: (value: any) => optionModel.value[optionItem.name] = value
                        })])]))
                    } else {
                        throw new Error("配置输入方式【" + optionItem.type + "】未定义")
                    }
                }

                result.push(h("div", {
                    style: {
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        width: "100%",
                        backgroundColor: "#f8f9fa",
                        height: "50px",
                        display: "flex",
                        justifyContent: "space-evenly",
                        alignItems: "center",
                        borderTop: "1px solid #e9ecef",
                        borderRadius: "0 0 8px 0"
                    }
                }, [
                    h("button", {
                        style: {
                            display: activeKey.value !== "" ? "" : "none",
                            fontSize: "13px",
                            backgroundColor: "#6c757d",
                            color: "white",
                            border: "none",
                            lineHeight: "28px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            padding: "0 12px",
                            transition: "all 0.2s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        },
                        onMouseenter: (e: any) => {
                            e.target.style.backgroundColor = "#5a6268"
                            e.target.style.transform = "translateY(-1px)"
                        },
                        onMouseleave: (e: any) => {
                            e.target.style.backgroundColor = "#6c757d"
                            e.target.style.transform = "translateY(0)"
                        },
                        onClick() {
                            let currentPath = activeKey.value.split("-")
                            currentPath.pop()

                            let item = viewValue.value as any
                            for (let index of currentPath) item = item.children[index]

                            optionValue.value = {
                                ...option[item.name],
                                value: item.option
                            }
                            activeKey.value = currentPath.join("-")
                        }
                    }, ["选中父元素"]),
                    h("button", {
                        style: {
                            display: optionValue.value.layout ? "" : "none",
                            fontSize: "13px",
                            backgroundColor: "#28a745",
                            color: "white",
                            border: "none",
                            lineHeight: "28px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            padding: "0 12px",
                            transition: "all 0.2s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        },
                        onMouseenter: (e: any) => {
                            e.target.style.backgroundColor = "#218838"
                            e.target.style.transform = "translateY(-1px)"
                        },
                        onMouseleave: (e: any) => {
                            e.target.style.backgroundColor = "#28a745"
                            e.target.style.transform = "translateY(0)"
                        },
                        onClick() {
                            dialogValue.value = {
                                name: "addItem",
                                params: {
                                    callback(data: any) {
                                        dialogValue.value = void 0
                                        if (data) {
                                            let item = viewValue.value as any

                                            if (activeKey.value !== "") {
                                                let currentPath = activeKey.value.split("-")
                                                for (let index of currentPath) item = item.children[index]
                                            }

                                            item.children.push(data)
                                        }
                                    }
                                }
                            }
                        }
                    }, ["添加子元素"]),
                    h("button", {
                        style: {
                            display: activeKey.value !== "" ? "" : "none",
                            fontSize: "13px",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            lineHeight: "28px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            padding: "0 12px",
                            transition: "all 0.2s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        },
                        onMouseenter: (e: any) => {
                            e.target.style.backgroundColor = "#c82333"
                            e.target.style.transform = "translateY(-1px)"
                        },
                        onMouseleave: (e: any) => {
                            e.target.style.backgroundColor = "#dc3545"
                            e.target.style.transform = "translateY(0)"
                        },
                        onClick() {
                            if (confirm("确定删除？")) {
                                let currentPath = activeKey.value.split("-")
                                let currentIndex = currentPath.pop()

                                let item = viewValue.value as any
                                for (let index of currentPath) item = item.children[index]

                                // 删除自己
                                item.children.splice(currentIndex, 1)

                                // 修改配置界面
                                optionValue.value = void 0
                                activeKey.value = ""
                            }
                        }
                    }, ["删除本元素"])
                ]))
            }
            return result
        }

        let viewValue = ref(props.modelValue)
        let clickRootEl = () => {
            let item = viewValue.value

            activeKey.value = ""
            optionValue.value = {
                ...option[item?.name],
                value: item?.option
            }
        }

        let renderFactory = (item: any, key: string) => {
            return h(index[item.name], {
                style: {
                    border: "2px dashed " + (activeKey.value === key ? "#007bff" : "transparent"),
                    borderRadius: "6px",
                    padding: "8px",
                    margin: "4px 0",
                    transition: "all 0.2s ease",
                    backgroundColor: activeKey.value === key ? "rgba(0, 123, 255, 0.05)" : "transparent"
                },
                option: alignOption(item.name, item.option),
                onClick: (event) => {
                    event.stopPropagation()
                    optionValue.value = {
                        ...option[item.name],
                        value: item.option
                    }
                    activeKey.value = key
                }
            }, {
                default: () => {

                    if (item.children.length === 0) {
                        return [h("div", {
                            style: {
                                fontSize: "13px",
                                padding: "15px",
                                border: "1px dashed #dee2e6",
                                margin: "8px",
                                borderRadius: "8px",
                                color: "#6c757d",
                                textAlign: "center",
                                backgroundColor: "#f8f9fa"
                            }
                        }, ["【" + option[item.name].name + "】无内容"])]
                    }

                    let children: Array<any> = []
                    for (let i = 0; i < item.children.length; i++) {
                        children.push(renderFactory(item.children[i], key + (key ? "-" : "") + i))
                    }
                    return children
                }
            });
        }

        clickRootEl()
        return () => {
            return h("div", {
                class: "vue3editor",
                style: {
                    display: "flex",
                    border: "none",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
                    backgroundColor: "#ffffff"
                }
            }, [

                // 内容
                h("div", {
                    class: "content",
                    onClick: clickRootEl,
                    style: {
                        flexGrow: 1,
                        overflow:'auto',
                        padding: "20px",
                        backgroundColor: "#f8f9fa"
                    }
                }, [renderFactory(viewValue.value, "")]),

                // 配置
                h("div", {
                    class: "config",
                    style: {
                        flexBasis: "280px",
                        borderLeft: "1px solid #e9ecef",
                        flexShrink: 0,
                        flexGrow: 0,
                        position: "relative",
                        backgroundColor: "#ffffff",
                        padding: "15px"
                    }
                }, configFactory()),

                // 弹框
                h(Teleport, {
                    to: "body"
                }, dialogFactory())

            ])
        }
    }
})

export {
    vue3editorEditor
}