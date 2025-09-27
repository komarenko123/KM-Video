// src/utils/metrika.ts
declare global {
  interface Window {
    ym?: (counterId: number, action: string, ...args: unknown[]) => void;
  }
}

const COUNTER_ID = 103946783;

export const metrikaGoals = {
  // WhatsApp цели
  whatsappClick: (source: string = 'unknown') => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'whatsapp_click', { source });
  },

  // Телефон цели
  phoneClick: (source: string = 'unknown') => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'phone_click', { source });
  },

  // Форма цели
  formSubmit: (formType: string = 'contact') => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'form_submit', { form_type: formType });
  },

  // Калькулятор цели
  calculatorView: () => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'calculator_view');
  },

  calculatorCalculate: (params: {
    loanAmount: number;
    rate: number;
    term: number;
    paymentType: string;
  }) => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'calculator_calculate', params);
  },

  // Другие цели
  sectionView: (sectionName: string) => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'section_view', { section: sectionName });
  },

  ctaClick: (ctaType: string, source: string = 'unknown') => {
    window.ym?.(COUNTER_ID, 'reachGoal', 'cta_click', { cta_type: ctaType, source });
  }
};



