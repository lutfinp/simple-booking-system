import { defineStore } from "pinia";

interface Room {
    id: number;
    name: string;
    capacity: number;
    location: string;
}

export const useRoom = defineStore("room", {
    state: () => ({
        rooms: [] as Room[],
    }),

    actions: {
        loadRooms() {
            this.rooms = [
                {
                    id: 1,
                    name: "Ruang 1",
                    capacity: 20,
                    location: "Menara Kompas, 1 Floor",
                },
                {
                    id: 2,
                    name: "Ruang 2",
                    capacity: 15,
                    location: "Menara Kompas, 2 Floor",
                },
                {
                    id: 3,
                    name: "Ruang 3",
                    capacity: 20,
                    location: "Menara Kompas, 3 Floor",
                },
                {
                    id: 4,
                    name: "Ruang 4",
                    capacity: 15,
                    location: "Menara Kompas, 4 Floor",
                },
                {
                    id: 5,
                    name: "Ruang 5",
                    capacity: 20,
                    location: "Menara Kompas, 5 Floor",
                },
                {
                    id: 6,
                    name: "Ruang 6",
                    capacity: 15,
                    location: "Menara Kompas, 6 Floor",
                },
            ];
        },
    },
});
