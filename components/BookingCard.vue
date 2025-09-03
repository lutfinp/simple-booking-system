<template>
    <div
        v-for="booking in bookingStore.bookings"
        :key="booking.id"
        class="flex flex-col gap-2 border border-gray-700 py-4 px-6 bg-[#202434] rounded-lg"
    >
        <div class="p-2 rounded-lg flex flex-col gap-2">
            <div class="flex gap-2 items-center">
                <Icon name="fa6-solid:building" size="30" class="text-white" />
                <p class="font-bold text-white text-xl">
                    {{ booking.roomName }}
                </p>
            </div>
            <div class="flex gap-2 items-center ml-1 mt-2">
                <Icon
                    name="fa6-solid:users-rectangle"
                    size="20"
                    class="text-gray-600"
                />
                <p class="text-gray-300">
                    Booking Name: {{ booking.userName }}
                </p>
            </div>
            <div class="flex gap-2 items-center ml-1">
                <Icon
                    name="fa6-solid:calendar-check"
                    size="25"
                    class="text-gray-600"
                />
                <p class="text-gray-300">Date: {{ booking.date }}</p>
            </div>
            <div class="flex gap-2 items-center ml-1">
                <Icon
                    name="fa6-solid:clock"
                    size="25"
                    class="text-gray-600"
                />
                <p class="text-gray-300">End Date: {{ booking.startTime}}</p>
            </div>
            <div class="flex gap-2 items-center ml-1">
                <Icon
                    name="fa6-solid:clock"
                    size="25"
                    class="text-gray-600"
                />
                <p class="text-gray-300">End Date: {{ booking.endTime}}</p>
            </div>
        </div>
        <div class="flex justify-end">
            <button
                @click="handleDelete(booking.id)"
                class="w-fit flex gap-2 items-center bg-[#ec4038] text-white font-semibold py-2 px-5 rounded-lg cursor-pointer hover:bg-[#d63a3b]"
            >
                <Icon name="fa6-solid:xmark" />
                <p>Cancel</p>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const bookingStore = useBooking();

const handleDelete = (id: string) => {
    bookingStore.deleteBooking(id);
};

onMounted(() => {
    bookingStore.loadBookings();
});
</script>
