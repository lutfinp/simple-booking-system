<template>
    <div class="flex flex-col gap-2">
        <p class="text-white font-semibold font-2xl">Check Room Availability</p>
        <div class="flex flex-row gap-2">
            <div class="flex flex-col gap-1 w-100">
                <label for="date" class="text-gray-300 font-semibold"
                    >Choose Date</label
                >
                <input
                    v-model="inputDate"
                    type="date"
                    id="date"
                    class="h-12 bg-[#303444] px-4 text-white placeholder:text-gray-400 border border-gray-600 rounded-lg"
                />
            </div>
            <div class="flex flex-col gap-1 w-100">
                <label for="start_time" class="text-gray-300 font-semibold"
                    >Choose Start Time</label
                >
                <input
                    v-model="startTime"
                    type="time"
                    id="start_time"
                    class="h-12 bg-[#303444] px-4 text-white placeholder:text-gray-400 border border-gray-600 rounded-lg"
                />
            </div>
            <div class="flex flex-col gap-1 w-100">
                <label for="end_time" class="text-gray-300 font-semibold"
                    >Choose End Time</label
                >
                <input
                    v-model="endTime"
                    type="time"
                    id="end_time"
                    class="h-12 bg-[#303444] px-4 text-white placeholder:text-gray-400 border border-gray-600 rounded-lg"
                />
            </div>
        </div>
    </div>

    <div class="flex flex-col gap-3">
        <div
            v-for="room in roomStore.rooms"
            :key="room.id"
            class="flex flex-col gap-2 border border-gray-700 py-4 px-6 bg-[#202434] rounded-lg"
        >
            <div class="p-2 rounded-lg flex flex-col gap-2">
                <div class="flex gap-2 items-center">
                    <Icon
                        name="fa6-solid:building"
                        size="30"
                        class="text-white"
                    />
                    <p class="font-bold text-white text-xl">{{ room.name }}</p>
                </div>
                <div class="flex gap-2 items-center ml-1 mt-2">
                    <Icon
                        name="fa6-solid:users-rectangle"
                        size="20"
                        class="text-gray-600"
                    />
                    <p class="text-gray-300">Capacity: {{ room.capacity }}</p>
                </div>
                <div class="flex gap-2 items-center ml-1">
                    <Icon
                        name="fa6-solid:location-dot"
                        size="25"
                        class="text-gray-600"
                    />
                    <p class="text-gray-300">Location: {{ room.location }}</p>
                </div>
                <div class="flex gap-2 items-center ml-1">
                    <Icon
                        name="fa6-solid:tag"
                        size="23"
                        class="text-gray-600"
                    />
                    <div class="flex gap-2 items-center">
                        <p class="text-gray-300">Status :</p>
                        <div
                            class="w-fit bg-green-700 text-white text-xs px-2 py-1 rounded-lg"
                            :class="[
                                bookingStore.isRoomAvailable(
                                    room.id,
                                    inputDate,
                                    startTime,
                                    endTime
                                )
                                    ? 'bg-green-700'
                                    : 'bg-red-700',
                            ]"
                        >
                            <p
                                v-if="
                                    bookingStore.isRoomAvailable(
                                        room.id,
                                        inputDate,
                                        startTime,
                                        endTime
                                    )
                                "
                            >
                                Available
                            </p>
                            <p v-else>Booked</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex justify-end">
                <button
                    @click="router.push(`/${room.id}`)"
                    :disabled="
                        !bookingStore.isRoomAvailable(
                            room.id,
                            inputDate,
                            startTime,
                            endTime
                        )
                    "
                    class="w-fit flex gap-2 items-center text-white font-semibold py-2 px-5 rounded-lg"
                    :class="[
                        bookingStore.isRoomAvailable(
                            room.id,
                            inputDate,
                            startTime,
                            endTime
                        )
                            ? 'bg-[#203c8c] hover:bg-[#203c9c] cursor-pointer'
                            : 'cursor-not-allowed bg-gray-400',
                    ]"
                >
                    <Icon name="fa6-solid:table-cells-row-lock" />
                    <p>Book</p>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const router = useRouter();

const roomStore = useRoom();
const bookingStore = useBooking();

const inputDate = ref("");
const startTime = ref("");
const endTime = ref("");

onMounted(() => {
    roomStore.loadRooms();
    bookingStore.loadBookings();
});
</script>
