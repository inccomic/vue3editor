<template>

    <h2>
        编辑
    </h2>
    <vue3editorEditor class="view" v-model="pageJson"></vue3editorEditor>

    <h2>
        显示
    </h2>
    <vue3editorView class="view" v-model="pageJson"></vue3editorView>

</template>
<script setup lang="ts">
import { ref } from "vue"
import { vue3editorEditor } from "./editor"
import { vue3editorView } from "./view"

let pageJson = ref({
    name: "flow", // 文档流布局
    option: {
        paddingTop: "20",
        paddingBottom: "20",
        paddingLeft: "20",
        paddingRight: "20"
    },
    children: [{
        name: "text", // 文本组件
        option: {
            content: "《滕王阁序》",
            align: "center",
            bold: true,
            fontSize: "18"
        },
        children: []
    }, {
        name: "text",
        option: {
            content: "王勃",
            align: "center",
            fontSize: "14",
            fontColor: "rgb(100,100,100)"
        },
        children: []
    }, {
        name: "text",
        option: {
            content: "豫章故郡，洪都新府。星分翼轸，地接衡庐。襟三江而带五湖，控蛮荆而引瓯越。物华天宝，龙光射牛斗之墟；人杰地灵，徐孺下陈蕃之榻。雄州雾列，俊采星驰。台隍枕夷夏之交，宾主尽东南之美。都督阎公之雅望，棨戟遥临；宇文新州之懿范，襜帷暂驻。十旬休假，胜友如云；千里逢迎，高朋满座。腾蛟起凤，孟学士之词宗；紫电青霜，王将军之武库。家君作宰，路出名区；童子何知，躬逢胜饯。"
        },
        children: []
    }, {
        name: "text",
        option: {
            content: "时维九月，序属三秋。潦水尽而寒潭清，烟光凝而暮山紫。俨骖騑于上路，访风景于崇阿；临帝子之长洲，得天人之旧馆。层峦耸翠，上出重霄；飞阁流丹，下临无地。鹤汀凫渚，穷岛屿之萦回；桂殿兰宫，即冈峦之体势。"
        },
        children: []
    }, {
        name: "text",
        option: {
            content: "......"
        },
        children: []
    }, {
        name: "flex",
        option: {
            horizontal: "center"
        },
        children: [{
            name: "image",
            option: {
                width: "260",
                src: "./src/images/Inc.Comic.png"
            },
            children: []
        }]
    }]
});
</script>
<style lang="scss" scoped>
.view {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    background-color: #ffffff;
}

h2 {
    font-size: 28px;
    font-weight: 600;
    color: #2c3e50;
    margin: 30px 0 20px;
    text-align: center;
    position: relative;

    &::after {
        content: '';
        display: block;
        width: 60px;
        height: 3px;
        background: linear-gradient(90deg, #007bff, #00d4ff);
        margin: 10px auto 0;
        border-radius: 2px;
    }
}

body {
    background-color: #f5f7fa;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
</style>