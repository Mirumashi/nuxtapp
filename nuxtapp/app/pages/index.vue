<template>
  <div class="p-6 space-y-4"bg-blue-600>
    <h1 class="text-2xl font-bold">I Love CTN Mak</h1>

    <!-- PrimeVue Buttons -->
    <div class="flex flex-wrap gap-2">
      <Button label="Primary" />
      <Button label="Secondary" severity="secondary" />
      <Button label="Success" severity="success" />
      <Button label="Info" severity="info" />
      <Button label="Warn" severity="warn" />
      <Button label="Danger" severity="danger" />
    </div>

    <!-- Tailwind CSS Button -->
    <div class="flex flex-wrap gap-2">
      <button class="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition duration-200">
        Tailwind Button
      </button>
    </div>

    <MyInfo />
  </div>
</template>
