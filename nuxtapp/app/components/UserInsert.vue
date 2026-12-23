<template>    
        <div class="w-full mt-5">
        <h1 class="text-2xl font-bold text-green-700">เพิ่ม User</h1>
        <FloatLabel class="w-full mt-6">
        <InputText id="username" v-model="user.username" class="w-full"/>
        <label for="username">ชื่อผู้ใช้</label>
        </FloatLabel>
        <FloatLabel class="w-full mt-6">
        <Password id="userpassword" v-model="user.userpassword" class="w-full" inputClass="w-full"/>
        <label for="userpassword">รหัสผ่าน</label>
        </FloatLabel>
        <FloatLabel class="w-full mt-6">
        <InputText id="userFullname" v-model="user.userFullname" class="w-full"/>
        <label for="userFullname">ชื่อ - สกุล</label>
        </FloatLabel>
        <FloatLabel class="w-full mt-6">
        <InputText id="useremail" v-model="user.useremail" class="w-full"/>
        <label for="useremail">อีเมล</label>
        </FloatLabel>
        <Button class="mt-6 w-full" label="บันทึก" icon="fas fa-save" @click="insertUser" />
    </div>
</template>

<script setup>
import Swal from 'sweetalert2'
const emit = defineEmits(["insertStatus"])

let user = ref({})

async function insertUser() {
    let response = await $fetch("/api/user", {
        method: "POST",
        body:user.value
        // body:{
        //     username: user.value.username,
        // }
    })
    if (response.status) {
        Swal.fire({
            icon: "success",
            title: "สำเร็จ",
            text: "บันทึกข้อมูลผู้ใช้เรียบร้อยเเล้ว"
        }).then(() => {

            emit("insertStatus",{status:
                true,
                insertID:response.data
            })
            user.value = {};
        });
    }
}

onMounted(() => {
    
});
</script>