import type { DefineComponent } from "vue";

export interface KProgressProps {
  percent: number;
  showText?: boolean;
  active?: boolean;
  bgColor?: string;
  cutColor?: string;
  cutWidth?: number;
  type?: "line" | "lump";
  border?: boolean;
  status?: "success" | "warning" | "error";
  lineHeight?: number;
  color?: string | string[] | ((percent: number) => string);
  colorFlow?: boolean;
  flowSecond?: number;
  activeColor?: string | string[];
  format?: (percent: number) => string | number;
}

declare const KProgress: DefineComponent<KProgressProps>;
export default KProgress;
