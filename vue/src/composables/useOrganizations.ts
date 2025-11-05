import { ref, computed } from 'vue';
import type { Organization } from '@/types/index';

const generateId = () => Math.random().toString(36).substr(2, 9);

export function useOrganizations() {
  const items = ref<Organization[]>([
    {
      id: generateId(),
      name: 'ООО "Вектор"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Сидоров',
      director: 'Сидоров С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Проектор"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Иванов',
      director: 'Иванов С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Лектор"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Смирнов',
      director: 'Смирнов С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Одуванчик"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Петров',
      director: 'Петров С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Ромашка"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Грибоедов',
      director: 'Грибоедов С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Тор"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Петров',
      director: 'Петров С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Фтор"',
      director: 'Иванов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП СидоровАС',
      director: 'Сидоров А.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    },
    {
      id: generateId(),
      name: 'ООО "Виктор"',
      director: 'Инов И.И.',
      phone: '+7 000 123 45 67',
      address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
    },
    {
      id: generateId(),
      name: 'ИП Сидов',
      director: 'Сидов С.С.',
      phone: '+7 000 56 78 99',
      address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
    }
  ]);

  const searchQuery = ref('');
  const sort = ref({ field: 'name' as keyof Organization, dir: 'asc' as 'asc' | 'desc' });
  const currentPage = ref(1);
  const itemsPerPage = 10;
  const modalVisible = ref(false);
  const editingItem = ref<Organization | null>(null);
  const modalData = ref<Organization>({
    id: '',
    name: '',
    director: '',
    phone: '',
    address: { city: '', street: '', house: '' }
  });

  const filteredAndSorted = computed(() => {
    let result = [...items.value];

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase();
      result = result.filter(item => item.director.toLowerCase().includes(q));
    }

    result.sort((a, b) => {
      const aVal = a[sort.value.field].toString().toLowerCase();
      const bVal = b[sort.value.field].toString().toLowerCase();
      if (aVal < bVal) return sort.value.dir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sort.value.dir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  });

  const totalPages = computed(() => Math.ceil(filteredAndSorted.value.length / itemsPerPage));
  const paginatedItems = computed(() =>
    filteredAndSorted.value.slice(
      (currentPage.value - 1) * itemsPerPage,
      currentPage.value * itemsPerPage
    )
  );

  const isModalValid = computed(() => {
    const d = modalData.value;
    return d.name && d.director && d.phone && d.address.city && d.address.street && d.address.house;
  });

  const sortBy = (field: keyof Organization) => {
    if (sort.value.field === field) {
      sort.value.dir = sort.value.dir === 'asc' ? 'desc' : 'asc';
    } else {
      sort.value.field = field;
      sort.value.dir = 'asc';
    }
    currentPage.value = 1;
  };

  const openAddModal = () => {
    editingItem.value = null;
    modalData.value = {
      id: '',
      name: '',
      director: '',
      phone: '',
      address: { city: '', street: '', house: '' }
    };
    modalVisible.value = true;
  };

  const openEditModal = (item: Organization) => {
    editingItem.value = item;
    modalData.value = JSON.parse(JSON.stringify(item));
    modalVisible.value = true;
  };

  const saveItem = () => {
    if (editingItem.value) {
      const idx = items.value.findIndex(i => i.id === editingItem.value!.id);
      items.value.splice(idx, 1, { ...modalData.value, id: editingItem.value.id });
    } else {
      items.value.push({ ...modalData.value, id: generateId() });
    }
    modalVisible.value = false;
  };

  const removeItem = (id: string) => {
    items.value = items.value.filter(i => i.id !== id);
    if (paginatedItems.value.length === 0 && currentPage.value > 1) {
      currentPage.value--;
    }
  };

  return {
    searchQuery,
    sort,
    currentPage,
    totalPages,
    paginatedItems,
    modalVisible,
    editingItem,
    modalData,
    isModalValid,

    sortBy,
    openAddModal,
    openEditModal,
    saveItem,
    removeItem
  };
}