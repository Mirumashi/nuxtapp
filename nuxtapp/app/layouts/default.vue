<template>
    <div>
        <Drawer v-model:visible="visible" header="Basic Drawer" class="w-full! md:w-100!">
            <p>A slide-in panel from the edge of the screen for contextual content.</p>
        </Drawer>
        <div>
        <div class="bg-pink-500 h-15 flex item-center">
            <Button @click="visible = true" iconOnly class="ml-5 mr-3">
        <i class="fa-solid fa-bars"> </i>
        <!-- <i class="fa-solid fa-bars fa-4xl"> </i> -->
            </Button>
            <img src="" class="w-10 h-10">
            <h1 class="text-white text-2xl">
            HEADER
            </h1>
        </div>
        <div class="grow py-8 px-10" >
        <slot />
        </div>
        <div class="h-20 bg-pink-200 text-center p-5">FOOTER</div>
    </div>
</div>
</template>

<script setup>
import { ref } from 'vue';
// import Bars from '@primeicons/vue/bars';
const visible = ref(false);
</script>