<script setup>
import Notificate from "@/components/Notificate.vue";

const {notifications} = defineProps(["notifications"]);
const emit = defineEmits(["close-notificate"]);

const handleCloseNotificate = (id) => {
  emit("close-notificate", id);
}

</script>

<template>
  <transition-group name="notif" tag="div"
                    class="flex flex-col fixed right-5 max-sm:z-10 -translate-y-0 gap-3 z-200 notifications-container">
    <div
        class="flex space-x-3 p-3 text-sm rounded border border-gray-300/60 z-200  bg-white  duration-300 w-90 notification-item"
        v-for="item in notifications">
      <Notificate :item="item" @close-notificate="handleCloseNotificate"/>
    </div>
  </transition-group>

</template>

<style scoped>

.notifications-container {
  position: fixed;
  top: 15px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 200;
}

.notification-item {
  background: white;
  padding: 12px 16px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  min-width: 250px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.notif-enter-from,
.notif-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.notif-enter-to,
.notif-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.notif-enter-active,
.notif-leave-active {
  transition: all 0.4s ease;
}
</style>