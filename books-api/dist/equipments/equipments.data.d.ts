export declare const EQUIPMENT_TYPES: readonly ["camera", "laptop", "sensor", "projector"];
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export declare const EQUIPMENT_STATUSES: readonly ["available", "borrowed", "repair"];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];
export type Equipment = {
    id: number;
    name: string;
    type: EquipmentType;
    status: EquipmentStatus;
    pricePerDay: number;
    year: number;
};
export declare const equipments: Equipment[];
