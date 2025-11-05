<template>
    <div class="modal-overlay" @click="close">
      <div class="modal" @click.stop>
        <h3>{{ editingItem ? 'Редактировать организацию' : 'Добавить организацию' }}</h3>
        <input v-model="modalData.name" placeholder="Название" />
        <input v-model="modalData.director" placeholder="ФИО директора" />
        <input v-model="modalData.phone" placeholder="Номер телефона" />
        <input v-model="modalData.address.city" placeholder="Город" />
        <input v-model="modalData.address.street" placeholder="Улица" />
        <input v-model="modalData.address.house" placeholder="Дом" />
        <div class="modal-actions">
          <button :disabled="!isModalValid" @click="save">
            {{ editingItem ? 'Сохранить' : 'OK' }}
          </button>
          <button @click="close">Отмена</button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import type{ Organization } from '@/types';
  
  defineProps<{
    modelValue: boolean;
    editingItem: Organization | null;
    modalData: Organization;
    isModalValid: boolean;
  }>();
  
  const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
    (e: 'save'): void;
  }>();
  
  const close = () => emit('update:modelValue', false);
  const save = () => emit('save');
  </script>
  
  <style scoped>
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  .modal {
    background: white;
    padding: 20px;
    border-radius: 8px;
    width: 90%;
    max-width: 500px;
  }
  .modal input {
    width: 100%;
    padding: 8px;
    margin: 6px 0;
    box-sizing: border-box;
  }
  .modal-actions {
    margin-top: 16px;
    display: flex;
    gap: 8px;
  }
  .modal-actions button {
    flex: 1;
    padding: 8px;
  }
  </style>