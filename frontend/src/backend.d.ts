import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reservation {
    date: string;
    name: string;
    time: string;
    numGuests: bigint;
    timestamp: Time;
    phone: string;
}
export interface Message {
    name: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllMessages(): Promise<Array<Message>>;
    getAllReservations(): Promise<Array<Reservation>>;
    submitMessage(name: string, phone: string, message: string): Promise<void>;
    submitReservation(name: string, phone: string, date: string, time: string, numGuests: bigint): Promise<void>;
}
