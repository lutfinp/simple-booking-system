import { defineStore } from "pinia";

interface Booking {
    id: string;
    roomId: number;
    roomName: string;
    userName: string;
    date: string;
    startTime: string;
    endTime: string;
}

export const useBooking = defineStore("booking", {
    state: () => ({
        bookings: [] as Booking[],
    }),

    actions: {
        loadBookings() {
            const saved = localStorage.getItem("bookings");
            if (saved) {
                this.bookings = JSON.parse(saved);
            }
        },

        saveBookings() {
            localStorage.setItem("bookings", JSON.stringify(this.bookings));
        },

        addBooking(newBooking: {
            roomId: number;
            userName: string;
            date: string;
            startTime: string;
            endTime: string;
        }) {
            console.log(newBooking.roomId);
            const room = useRoom().rooms.find(
                (r) => r.id === newBooking.roomId
            );

            if (!room) {
                console.log("jalan");
                return;
            }

            this.bookings.push({
                id: `${room.id}-${newBooking.date}-${newBooking.startTime}-${newBooking.endTime}`,
                roomId: room.id,
                roomName: room.name,
                userName: newBooking.userName,
                date: newBooking.date,
                startTime: newBooking.startTime,
                endTime: newBooking.endTime,
            });

            this.saveBookings();
        },

        deleteBooking(id: string) {
            this.bookings = this.bookings.filter((e) => e.id !== id);
            this.saveBookings();
        },

        isRoomAvailable(
            roomId: number,
            date: string,
            startTime: string,
            endTime: string
        ) {
            const newStart = new Date(`${date}T${startTime}`).getTime();
            const newEnd = new Date(`${date}T${endTime}`).getTime();

            return !this.bookings.some((b) => {
                if (b.roomId !== roomId || b.date !== date) return false;

                const bookedStart = new Date(
                    `${b.date}T${b.startTime}`
                ).getTime();
                const bookedEnd = new Date(`${b.date}T${b.endTime}`).getTime();

                return newStart < bookedEnd && newEnd > bookedStart;
            });
        },
    },
});
