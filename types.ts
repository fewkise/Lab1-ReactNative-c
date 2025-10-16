export type ShapeType='rectangle'
export interface Dimensions {
    induct:string;
    m:string;
    delta:string;
}
export interface ShapeConfig {
    name:string;
    inputs:InputField[];
    formula:string;
}
export interface InputField {
    key:keyof Dimensions;
    placeholder:string;
    label:string;
}
export interface CalculationHistory{
    calculation:string;
    timestamp:string;
    area:number [];
    shape:string;
}