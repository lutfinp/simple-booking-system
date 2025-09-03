<template>
    <div
        class="flex gap-3"
        :class="props.title == 'Booking List' ? 'flex-col ' : 'flex-row'"
    >
        <NuxtLink
            to="/"
            v-if="props.title == 'Booking List'"
            class="flex flex-row gap-3 mb-4 text-xl font-semibold items-center"
        >
            <Icon
                name="fa6-solid:angle-left"
                size="25"
                class="text-[#5ba5fe]"
            />
            <h1 class="text-white">Back to room list</h1>
        </NuxtLink>
        <div class="flex flex-row gap-3 items-center">
            <Icon :name="icon" size="25" class="text-[#5ba5fe]" />
            <h1 class="text-white text-xl font-bold">{{ title }}</h1>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps(["title", "icon"]);
</script>
