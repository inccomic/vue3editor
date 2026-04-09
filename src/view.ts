import { defineComponent, h, ref } from 'vue'
import index from "./components/index"

let vue3editorView = defineComponent({
    name: 'vue3editorView',
    props: {
        modelValue: {
            type: Object
        }
    },
    setup(props) {
        let viewValue = ref(props.modelValue)
        let renderFactory = (item: any) => {
            return h(index[item.name], {
                option: item.option
            }, {
                default: () => {
                    let children: Array<any> = []
                    for (let i = 0; i < item.children.length; i++) {
                        children.push(renderFactory(item.children[i]))
                    }
                    return children
                }
            })
        }
        return () => {
            return h("div", {
                class: "vue3editor",
            }, [renderFactory(viewValue.value)])
        }
    }
})

export {
    vue3editorView
}