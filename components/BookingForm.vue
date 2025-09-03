<template>
    <div
        class="flex justify-self-center border w-120 items-center border-gray-700 rounded-lg px-8 py-5 flex-col bg-[#202434] gap-1"
    >
        <Icon name="fa6-solid:building-user" size="40" class="text-white" />
        <h1 class="text-white text-3xl font-bold">Booking Form</h1>
        <h3 class="text-lg text-gray-400 mb-3">
            Fill the form for booking this room
        </h3>
        <form class="flex flex-col gap-1 w-full mb-2">
            <label for="name" class="text-gray-300 font-semibold">Name</label>
            <input
                v-model="name"
                type="text"
                id="name"
                placeholder="Enter your username"
                class="mb-2 h-12 bg-[#303444] px-4 text-white placeholder:text-gray-400 border border-gray-600 rounded-lg"
            />
            <div class="flex flex-col gap-1 w-full mb-2">
                <label for="booking_start" class="text-gray-300 font-semibold"
                    >Booking Start</label
                >
                <input
                    v-model="startDate"
                    type="date"
                    id="booking_start"
                    class="mb-2 h-12 bg-[#303444] px-4 text-white placeholder:text-gray-400 border border-gray-600 rounded-lg"
                />
            </div>
            <div class="flex gap-4">
                <div class="flex flex-col gap-1 w-full">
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
                <div class="flex flex-col gap-1 w-full">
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
        </form>
        <div class="flex justify-end gap-3">
            <button
                @click="router.push('/')"
                class="w-fit flex gap-2 items-center bg-[#ec4038] text-white font-semibold py-2 px-5 rounded-lg cursor-pointer hover:bg-[#d63a3b]"
            >
                <Icon name="fa6-solid:xmark" />
                <p>Cancel</p>
            </button>
            <button
                @click="handleSubmit"
                :disabled="
                    !bookingStore.isRoomAvailable(
                        Number(route.params.id),
                        startDate, startTime, endTime
                    )
                "
                class="w-fit flex gap-2 items-center text-white font-semibold py-2 px-5 rounded-lg"
                :class="[
                    bookingStore.isRoomAvailable(
                        Number(route.params.id),
                        startDate, startTime, endTime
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
</template>

<script setup lang="ts">
const router = useRouter();
const route = useRoute();

const bookingStore = useBooking();

const name = ref("");
const startDate = ref("");
const startTime = ref("");
const endTime = ref("");

const handleSubmit = () => {
    if (!name.value || !startDate.value || !startTime.value || !endTime.value) {
        alert("Please fill all fields!");
        return;
    }

    bookingStore.addBooking({
        roomId: Number(route.params.id),
        userName: name.value,
        date: startDate.value,
        startTime: startTime.value,
        endTime: endTime.value
    });

    alert("Booking Succes");

    router.push("/");
};
</script>
