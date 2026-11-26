import { Language, SYMPTOMS, SymptomId, UnitType } from '../data/content';

export const WHATSAPP_PHONE = '34600000000';

export function calculatePrice(units: number, type: UnitType) {
  const baseUnitPrice = type === 'split' ? 59 : 129;
  const hasDiscount = units >= 2;
  const unitPrice = hasDiscount ? Math.round(baseUnitPrice * 0.85) : baseUnitPrice;
  const total = unitPrice * units;
  const savingsFromDiscount = (baseUnitPrice - unitPrice) * units;

  return {
    unitPrice,
    total,
    savingsFromDiscount,
    hasDiscount,
  };
}

export function calculateAnnualElectricitySavings(
  units: number,
  type: UnitType,
  symptoms: SymptomId[]
): number {
  const basePerUnit = type === 'split' ? 125 : 240;
  const boost = symptoms.includes('weak_cooling') || symptoms.includes('preventive') ? 1.25 : 1;
  return Math.round(units * basePerUnit * boost);
}

export function buildWhatsAppUrl(params: {
  lang: Language;
  units: number;
  type: UnitType;
  symptoms: SymptomId[];
}): string {
  const { lang, units, type, symptoms } = params;
  const symptomLabels = symptoms
    .map((id) => SYMPTOMS.find((s) => s.id === id)?.label[lang])
    .filter(Boolean)
    .join(', ');

  const unitTypeText =
    type === 'split'
      ? lang === 'es'
        ? 'Split'
        : lang === 'en'
          ? 'Wall Split'
          : 'Настенный Split'
      : lang === 'es'
        ? 'Conductos'
        : lang === 'en'
          ? 'Ducted'
          : 'Канальный';

  const unitsDisplay = units >= 4 ? '4+' : String(units);

  let message = '';
  if (lang === 'es') {
    message = `¡Hola! Quiero pedir limpieza de aire acondicionado. Tipo: ${unitTypeText}. Unidades: ${unitsDisplay}.${
      symptomLabels ? ` Problemas: ${symptomLabels}.` : ''
    }`;
  } else if (lang === 'en') {
    message = `Hello! I would like to book an AC cleaning. Type: ${unitTypeText}. Units: ${unitsDisplay}.${
      symptomLabels ? ` Issues: ${symptomLabels}.` : ''
    }`;
  } else {
    message = `Здравствуйте! Хочу заказать чистку кондиционера. Тип: ${unitTypeText}. Количество блоков: ${unitsDisplay}.${
      symptomLabels ? ` Проблемы: ${symptomLabels}.` : ''
    }`;
  }

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
