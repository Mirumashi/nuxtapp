<template>
    <div>
        <h2>ชื่อ :{{name}}</h2>
        <h2>เเผนก{{department}}</h2>
    </div>
</template>

<script setup>
import { ref } from "vue";
const name = ref ('ยศกร เรืองรินทร์');
const department = ref ('เทคนิคคอม');
</script>