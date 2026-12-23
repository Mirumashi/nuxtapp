<template>
    <h1 class="text-2xl">ข้อมูล User</h1>
    <div class="w-full">
        <div>
            <Button @click="insertDialog = true" label="เพิ่ม" icon="fas fa-plus-circle"/><!----</Button>----->
        </div>
        <DataTable :value="userInfo" tableStyle="min-width: 50rem">
            <Column field="userid" header="รหัส" />
            <Column field="username" header="ชื่อผู้ใช้" />
            <Column field="userFullname" header="ชื่อ-สกุล" />
            <Column field="useremail" header="อีเมล์" />
            <Column field="usercreatedAt" header="วันที่สมัคร" />
            <Column header="Actions">
                <template #body="{data}">
                    <!-- {{ data }} -->
                    <Button icon="fas fa-edit" severity="warn" class="m-1"@clink="updateData(data.userId)"/>
                    <Button icon="fas fa-trash" severity="danger" class="m-1"@clink="deleteData(data.userId)"/>
                </template>
            </Column>
        </DataTable>
    </div>
    <Divider class="w-full" />
        <div class="flex justify-center">
            <!--Dailog เพิ่ม User-->
            <Dialog v-model:visible="insertDialog" modal header="Edit Profile" :style="{ width: '24rem' }">
                <UserInsert @insertStatus="inserted"/>
            </Dialog>
        </div>

        <div class="flex justify-center">
            <!--Dailog เเก้ไข User-->
            <Dialog v-model:visible="updateDialog" modal header="Edit Profile" :style="{ width: '24rem' }">
                <UserUpdate :userId="userId" @updateStatus="updated"/>
            </Dialog>
        </div>

        <div class="flex justify-center">
            <!--Dailog ลบ User-->
            <Dialog v-model:visible="deleteDialog" modal header="Edit Profile" :style="{ width: '24rem' }">

            </Dialog>
        </div>
</template>

<script setup>
const userInfo = ref([])
let userId = ref()
let insertDialog = ref(false)
let updateDialog = ref(false)
let deleteDialog = ref(false)
onMounted(() => {
    getUser();
});

async function getUser() {
    let response = await $fetch("/api/users", {
        method: "GET",
    })
    if (response.status) {
        userInfo.value = response.data;
    }
}

async function inserted(data) {
    if (data.status){
        await getUser()
        insertDialog.value = false
    }
}

function updateData(id) {
    userId.value = id
    updateDialog.value = true
}

async function updated(data) {
    if(data.status){
        await getUser()
        updateDialog.value = false
    }
}

async function deleteData(id) {
    userId.value = id
        deleteDialog.value = true
    
}

async function deleted(data) {
    if(data.status){
        await getUser
        deleteData.value = false
    }
}
</script>
