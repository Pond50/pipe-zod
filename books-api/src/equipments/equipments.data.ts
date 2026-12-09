export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];

export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 Mirrorless Camera', type: 'camera', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 2, name: 'Sony Alpha A7 IV Kit', type: 'camera', status: 'borrowed', pricePerDay: 850, year: 2567 },
  { id: 3, name: 'MacBook Pro 14 M3 Lab', type: 'laptop', status: 'available', pricePerDay: 600, year: 2567 },
  { id: 4, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'borrowed', pricePerDay: 500, year: 2566 },
  { id: 5, name: 'DHT22 Temperature Humidity Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 80, year: 2564 },
  { id: 6, name: 'LiDAR Distance Sensor RPLIDAR A1', type: 'sensor', status: 'repair', pricePerDay: 220, year: 2565 },
  { id: 7, name: 'Epson EB-X51 XGA Projector', type: 'projector', status: 'available', pricePerDay: 350, year: 2563 },
  { id: 8, name: 'BenQ TH585P Full HD Projector', type: 'projector', status: 'borrowed', pricePerDay: 420, year: 2565 },
  { id: 9, name: 'Ultrasonic Rangefinder Module Pack', type: 'sensor', status: 'available', pricePerDay: 50, year: 2562 },
  { id: 10, name: 'Dell Precision 5570 Workstation', type: 'laptop', status: 'repair', pricePerDay: 700, year: 2565 },
];
