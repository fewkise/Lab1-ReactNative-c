import {ShapeType,ShapeConfig} from "./types";

export const shapeConfigs: Record<ShapeType, ShapeConfig> = {
    rectangle:{
        name:"Вычисления энергии и силы тока",
        inputs:[
            {key:"induct",placeholder:"Индуктивность",label:"L"},
            {key:"m",placeholder:"Коэффициент изменения",label:"m"},
            {key:"delta",placeholder:"Энергия магнитного поля",label:"Δ w"}
        ],
        formula:'w1 = ΔW / (m² - 1), I1 = sqrt(2 * w1 / L)'
    },

}