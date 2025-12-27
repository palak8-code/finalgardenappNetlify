export interface PlantType {
  id: string;
  name: string;
  care: string;
  icon: string;
}

export interface ActivityType {
  id: string;
  label: string;
  icon: string;
  description: string;
  bestFor: string[];
}

export interface FrequencyOption {
  value: string;
  label: string;
  days: number;
}

export const masterPlantTypes: PlantType[] = [
  { id: 'indoor', name: 'Indoor Plant', care: 'Low light, moderate water', icon: '🪴' },
  { id: 'outdoor', name: 'Outdoor Plant', care: 'Full sun, regular water', icon: '🌳' },
  { id: 'succulent', name: 'Succulent', care: 'Bright light, minimal water', icon: '🌵' },
  { id: 'herb', name: 'Herb', care: 'Bright light, frequent water', icon: '🌿' },
  { id: 'flowering', name: 'Flowering Plant', care: 'Bright light, moderate water', icon: '🌸' },
  { id: 'fern', name: 'Fern', care: 'Indirect light, high humidity', icon: '🌿' },
  { id: 'cactus', name: 'Cactus', care: 'Full sun, minimal water', icon: '🌵' },
  { id: 'vegetable', name: 'Vegetable', care: 'Full sun, daily water', icon: '🥬' },
];

export const masterActivityTypes: ActivityType[] = [
  {
    id: 'misting',
    label: 'Misting',
    icon: '💦',
    description: 'Light spray of water on leaves',
    bestFor: ['fern', 'indoor', 'flowering'],
  },
  {
    id: 'watering',
    label: 'Watering',
    icon: '💧',
    description: 'Regular watering of soil',
    bestFor: ['outdoor', 'herb', 'vegetable', 'flowering', 'indoor'],
  },
  {
    id: 'fertilizers',
    label: 'Fertilizers',
    icon: '🌱',
    description: 'Nutrient application',
    bestFor: ['flowering', 'vegetable', 'herb', 'outdoor'],
  },
  {
    id: 'pruning',
    label: 'Pruning',
    icon: '✂️',
    description: 'Trimming dead or excess growth',
    bestFor: ['outdoor', 'flowering', 'herb'],
  },
  {
    id: 'repotting',
    label: 'Repotting',
    icon: '🪴',
    description: 'Moving to larger container',
    bestFor: ['indoor', 'outdoor', 'succulent'],
  },
];

export const frequencyOptions: FrequencyOption[] = [
  { value: 'daily', label: 'Daily', days: 1 },
  { value: 'every_2_days', label: 'Every 2 Days', days: 2 },
  { value: 'every_3_days', label: 'Every 3 Days', days: 3 },
  { value: 'every_4_days', label: 'Every 4 Days', days: 4 },
  { value: 'every_5_days', label: 'Every 5 Days', days: 5 },
  { value: 'every_6_days', label: 'Every 6 Days', days: 6 },
  { value: 'every_7_days', label: 'Every 7 Days', days: 7 },
  { value: 'every_8_days', label: 'Every 8 Days', days: 8 },
  { value: 'every_9_days', label: 'Every 9 Days', days: 9 },
  { value: 'every_10_days', label: 'Every 10 Days', days: 10 },
  { value: 'every_11_days', label: 'Every 11 Days', days: 11 },
  { value: 'every_12_days', label: 'Every 12 Days', days: 12 },
  { value: 'every_13_days', label: 'Every 13 Days', days: 13 },
  { value: 'every_14_days', label: 'Every 14 Days', days: 14 },
  { value: 'every_15_days', label: 'Every 15 Days', days: 15 },
];

export interface Plant {
  id: string;
  name: string;
  type: string;
  typeName: string;
  careInfo: string;
  icon: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  plantId: string;
  plantName: string;
  plantIcon: string;
  activities: string[];
  frequency: string;
  startDate: string;
  startTime: string;
  createdAt: string;
  lastTriggered?: string;
}

export interface CompletedActivity {
  id: string;
  plantId: string;
  plantName: string;
  plantIcon: string;
  activities: string[];
  completedAt: string;
  scheduledFor: string;
}

export interface Notification {
  id: string;
  activityId: string;
  plantId: string;
  plantName: string;
  plantIcon: string;
  activities: string[];
  timestamp: string;
  snoozedUntil?: string;
}
