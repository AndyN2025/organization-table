"use strict";
class OrganizationDirectory {
    constructor() {
        this.items = [];
        this.filteredAndSorted = [];
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.sortField = 'name';
        this.sortDir = 'asc';
        this.editingItem = null;
        this.searchInput = document.getElementById('search');
        this.tbody = document.getElementById('tbody');
        this.pageInfo = document.getElementById('page-info');
        this.prevBtn = document.getElementById('prev');
        this.nextBtn = document.getElementById('next');
        // Modal elements
        this.modal = document.getElementById('modal');
        this.overlay = document.getElementById('overlay');
        this.modalTitle = document.getElementById('modal-title');
        this.nameInput = document.getElementById('name');
        this.directorInput = document.getElementById('director');
        this.phoneInput = document.getElementById('phone');
        this.cityInput = document.getElementById('city');
        this.streetInput = document.getElementById('street');
        this.houseInput = document.getElementById('house');
        this.saveBtn = document.getElementById('save');
        this.cancelBtn = document.getElementById('cancel');
        this.initItems();
        this.bindEvents();
        this.render();
    }
    initItems() {
        const generateId = () => Math.random().toString(36).substr(2, 9);
        this.items = [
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
            }
        ];
    }
    bindEvents() {
        this.searchInput.addEventListener('input', () => {
            this.currentPage = 1;
            this.render();
        });
        document.getElementById('addBtn').addEventListener('click', () => this.openAddModal());
        document.getElementById('sort-name').addEventListener('click', () => this.setSort('name'));
        document.getElementById('sort-director').addEventListener('click', () => this.setSort('director'));
        this.prevBtn.addEventListener('click', () => {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.render();
            }
        });
        this.nextBtn.addEventListener('click', () => {
            if (this.currentPage < this.totalPages()) {
                this.currentPage++;
                this.render();
            }
        });
        // Modal
        this.overlay.addEventListener('click', () => this.closeModal());
        this.cancelBtn.addEventListener('click', () => this.closeModal());
        this.saveBtn.addEventListener('click', () => this.saveItem());
        const inputs = [this.nameInput, this.directorInput, this.phoneInput, this.cityInput, this.streetInput, this.houseInput];
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.saveBtn.disabled = !this.isFormValid();
            });
        });
    }
    setSort(field) {
        if (this.sortField === field) {
            this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        }
        else {
            this.sortField = field;
            this.sortDir = 'asc';
        }
        this.currentPage = 1;
        this.render();
    }
    totalPages() {
        return Math.ceil(this.filteredAndSorted.length / this.itemsPerPage);
    }
    render() {
        // Фильтрация
        let result = [...this.items];
        const query = this.searchInput.value.trim().toLowerCase();
        if (query) {
            result = result.filter(item => item.director.toLowerCase().includes(query));
        }
        // Сортировка
        result.sort((a, b) => {
            const aVal = a[this.sortField].toLowerCase();
            const bVal = b[this.sortField].toLowerCase();
            if (aVal < bVal)
                return this.sortDir === 'asc' ? -1 : 1;
            if (aVal > bVal)
                return this.sortDir === 'asc' ? 1 : -1;
            return 0;
        });
        this.filteredAndSorted = result;
        // Пагинация
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const pageItems = this.filteredAndSorted.slice(start, start + this.itemsPerPage);
        // Рендер таблицы
        this.tbody.innerHTML = '';
        pageItems.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
          <td>${item.name}</td>
          <td>${item.director}</td>
          <td>${item.phone}</td>
          <td>${item.address.city}, ${item.address.street}, д. ${item.address.house}</td>
          <td style="cursor:pointer;">X</td>
        `;
            tr.addEventListener('click', (e) => {
                if (e.target.closest('td:last-child')) {
                    e.stopPropagation();
                    this.removeItem(item.id);
                }
                else {
                    this.openEditModal(item);
                }
            });
            this.tbody.appendChild(tr);
        });
        // Обновление пагинации
        this.pageInfo.textContent = `Стр. ${this.currentPage} из ${this.totalPages()}`;
        this.prevBtn.disabled = this.currentPage === 1;
        this.nextBtn.disabled = this.currentPage === this.totalPages();
    }
    openAddModal() {
        this.editingItem = null;
        this.modalTitle.textContent = 'Добавить организацию';
        this.nameInput.value = '';
        this.directorInput.value = '';
        this.phoneInput.value = '';
        this.cityInput.value = '';
        this.streetInput.value = '';
        this.houseInput.value = '';
        this.saveBtn.disabled = true;
        this.modal.style.display = 'block';
        this.overlay.style.display = 'block';
    }
    openEditModal(item) {
        this.editingItem = { ...item };
        this.modalTitle.textContent = 'Редактировать организацию';
        this.nameInput.value = item.name;
        this.directorInput.value = item.director;
        this.phoneInput.value = item.phone;
        this.cityInput.value = item.address.city;
        this.streetInput.value = item.address.street;
        this.houseInput.value = item.address.house;
        this.saveBtn.disabled = false;
        this.modal.style.display = 'block';
        this.overlay.style.display = 'block';
    }
    closeModal() {
        this.modal.style.display = 'none';
        this.overlay.style.display = 'none';
    }
    isFormValid() {
        return Boolean(this.nameInput.value &&
            this.directorInput.value &&
            this.phoneInput.value &&
            this.cityInput.value &&
            this.streetInput.value &&
            this.houseInput.value);
    }
    saveItem() {
        const newItem = {
            id: this.editingItem?.id || Math.random().toString(36).substr(2, 9),
            name: this.nameInput.value,
            director: this.directorInput.value,
            phone: this.phoneInput.value,
            address: {
                city: this.cityInput.value,
                street: this.streetInput.value,
                house: this.houseInput.value
            }
        };
        if (this.editingItem) {
            const idx = this.items.findIndex(i => i.id === this.editingItem.id);
            this.items[idx] = newItem;
        }
        else {
            this.items.push(newItem);
        }
        this.closeModal();
        this.render();
    }
    removeItem(id) {
        this.items = this.items.filter(i => i.id !== id);
        if (this.currentPage > this.totalPages()) {
            this.currentPage = this.totalPages() || 1;
        }
        this.render();
    }
}
new OrganizationDirectory();
