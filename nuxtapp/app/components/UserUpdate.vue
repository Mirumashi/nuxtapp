<template>    
        <div class="w-full mt-5">
        <h1 class="text-2xl font-bold text-orange-600">เเก้ไข User(id:{{ props.userId }})</h1>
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
        <Button class="mt-6 w-full" label="เเก้ไข" icon="fas fa-save" severity="warn" @click="updateUser"/>
    </div>
</template>

<script setup>
import { param } from 'drizzle-orm';
import Swal from 'sweetalert2'
const emit = defineEmits(["updateStatus"])
const props = defineProps({
    userId: {
        type: String,
        default: ""
    }
})
let user = ref({})
async function getUseByID(userId) {
    const response = await $fetch("/api/user",{
    method:"GET",
    params: {
        fn:"getById",
        userId: userId
    }
})
if(response.status){
    user.value = response.data
}
}
async function updateStatus() {
    let response = await $fetch("/api/user", {
        method: "PUT",
        body:{
        userId: user.value.userId,
        username: user.value.username,
        userpassword: user.value.userpassword,
        userFullname: user.value.userFullname,
        useremail: user.value.useremail

        }
        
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