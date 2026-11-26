import { useState } from 'react';
import { Language, SymptomId, UnitType } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CalculatorSection } from './components/CalculatorSection';
import { ProcessCoverageTrust } from './components/ProcessCoverageTrust';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomId[]>([]);
  const [units, setUnits] = useState<number>(1);
  const [unitType, setUnitType] = useState<UnitType>('split');
  const [syncedFrom3D, setSyncedFrom3D] = useState(false);

  const handleAddSymptomsFrom3D = (symptoms: SymptomId[]) => {
    setSelectedSymptoms((prev) => {
      const next = new Set(prev);
      symptoms.forEach((s) => next.add(s));
      return Array.from(next);
    });
    setSyncedFrom3D(true);
  };

  const handleToggleSymptom = (id: SymptomId) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar lang={lang} onChangeLang={setLang} />
      <main className="flex-1 pt-[86px] md:pt-[60px]">
        <HeroSection
          lang={lang}
          selectedSymptoms={selectedSymptoms}
          onAddSymptoms={handleAddSymptomsFrom3D}
        />
        <CalculatorSection
          lang={lang}
          selectedSymptoms={selectedSymptoms}
          onToggleSymptom={handleToggleSymptom}
          units={units}
          onChangeUnits={setUnits}
          unitType={unitType}
          onChangeUnitType={setUnitType}
          syncedFrom3D={syncedFrom3D}
        />
        <ProcessCoverageTrust
          lang={lang}
          selectedSymptoms={selectedSymptoms}
          units={units}
          unitType={unitType}
        />
      </main>
    </div>
  );
}
