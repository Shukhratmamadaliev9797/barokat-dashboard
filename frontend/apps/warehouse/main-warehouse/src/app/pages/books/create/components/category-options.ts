export type CategoryOption = {
  id: string;
  name: string;
  children?: CategoryOption[];
};

export const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    id: 'darslik',
    name: 'Darslik',
    children: [
      { id: 'aniq-fanlar', name: 'Aniq fanlar' },
      { id: 'ijtimoiy-fanlar', name: 'Ijtimoiy fanlar' },
      { id: 'til-va-adabiyot', name: 'Til va adabiyot' },
    ],
  },
  {
    id: 'qollanma',
    name: "Qo'llanma",
    children: [
      { id: 'test-toplam', name: "Test to'plam" },
      { id: 'grammatika', name: 'Grammatika' },
      { id: 'amaliyot', name: 'Amaliyot' },
    ],
  },
  {
    id: 'badiiy',
    name: 'Badiiy adabiyot',
    children: [
      { id: 'roman', name: 'Roman' },
      { id: 'qissa', name: 'Qissa' },
      { id: 'she-riyat', name: "She'riyat" },
    ],
  },
];
