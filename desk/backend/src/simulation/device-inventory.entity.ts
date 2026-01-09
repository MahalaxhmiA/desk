import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('device_inventory')
export class DeviceInventory {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    deviceId: string; // D1001

    @Column()
    employeeId: string; // E101

    @Column()
    deviceType: string; // Laptop

    @Column()
    os: string; // Windows 11

    @Column()
    lastPatchDate: Date;

    @Column()
    status: string; // Healthy
}
