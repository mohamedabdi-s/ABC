declare module "react" {
  const React: any;
  export default React;
  export const useState: any;
  export const useEffect: any;
  export const Fragment: any;
  export type ReactNode = any;
}

declare module "react/jsx-runtime" {
  export function jsx(type: any, props?: any, key?: any): any;
  export function jsxs(type: any, props?: any, key?: any): any;
  export function jsxDEV(type: any, props?: any, key?: any): any;
}

declare module "lucide-react" {
  export const DollarSign: any;
  export const TrendingUp: any;
  export const Calendar: any;
  export const Percent: any;
  export const Flag: any;
  export const Download: any;
  export const BarChart3: any;
  export const Table: any;
}

declare module "recharts" {
  export const BarChart: any;
  export const Bar: any;
  export const XAxis: any;
  export const YAxis: any;
  export const Tooltip: any;
  export const ResponsiveContainer: any;
  export const PieChart: any;
  export const Pie: any;
  export const Cell: any;
  export const Legend: any;
}

declare module "@/components/InvestmentCalculator/ModeSelector" {
  export const ModeSelector: any;
}

declare module "@/components/InvestmentCalculator/TabNavigation" {
  export const TabNavigation: any;
}

declare module "@/components/InvestmentCalculator/AccumulationMode/AccumulationMode" {
  export const AccumulationMode: any;
}

declare module "@/components/InvestmentCalculator/WithdrawalMode/WithdrawalMode" {
  export const WithdrawalMode: any;
}

declare module "@/hooks/useAccumulationState" {
  export function useAccumulationState(...args: any[]): any;
}

declare module "@/hooks/useWithdrawalState" {
  export function useWithdrawalState(...args: any[]): any;
}

declare global {
  namespace JSX {
    interface Element {
      [key: string]: any;
    }

    interface ElementClass {
      [key: string]: any;
    }

    interface IntrinsicElements {
      [elemName: string]: any;
    }

    interface ElementAttributesProperty {
      props: any;
    }

    interface ElementChildrenAttribute {
      children: any;
    }

    type LibraryManagedAttributes<C, P> = P;
  }
}

export {};
