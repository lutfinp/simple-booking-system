<template>
    <div class="py-5 px-5 pr-4 bg-[#1c3ca4] text-white">
        <div class="flex flex-row justify-between items-center">
            <div class="flex flex-row gap-2 items-center">
                <Icon name="fa6-solid:building-user" size="30" />
                <NuxtLink to="/" class="text-white text-xl font-bold">
                    <h1>Room Booking System</h1>
                </NuxtLink>
            </div>

            <button
                @click="router.push('/booking')"
                class="w-fit flex gap-2 items-center bg-[#161d2d] text-white font-semibold py-2 px-5 rounded-lg cursor-pointer hover:bg-[#203c8c]"
            >
                <Icon name="fa6-solid:clipboard-list" size="20" />
                <p>Booking List</p>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const router = useRouter();
</script>
