document.addEventListener('DOMContentLoaded', () => {
    const topicsContainer = document.getElementById('topics-container');
    const modal = document.getElementById('modal');
    const closeModalBtn = document.getElementById('close-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalSteps = document.getElementById('modal-steps');

    // Очищаем главный контейнер перед генерацией
    topicsContainer.innerHTML = '';

    // Перебираем категории
    aidCategories.forEach(category => {
        // 1. Создаем блок-обертку для всей категории (чтобы ничего не смешивалось)
        const categorySection = document.createElement('div');
        categorySection.className = 'category-section';
        categorySection.style.marginBottom = '50px'; // Отступ между разделами

        // 2. Добавляем заголовок раздела
        const categoryHeader = document.createElement('h3');
        categoryHeader.className = 'category-title';
        categoryHeader.textContent = category.title;
        categorySection.appendChild(categoryHeader);

        // 3. Создаем отдельную сетку для карточек внутри ЭТОЙ категории
        const grid = document.createElement('div');
        grid.className = 'grid-container';

        // 4. Генерируем карточки и складываем их только в этот грид
        for (let key in category.topics) {
            const topic = category.topics[key];
            
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3 class="card-title">${topic.title}</h3>
                <p class="card-desc">${topic.description}</p>
                <button class="btn" data-category="${category.title}" data-topic="${key}">Изучить пошагово</button>
            `;
            
            grid.appendChild(card);
        }

        // Кладем сетку с карточками внутрь секции категории
        categorySection.appendChild(grid);
        
        // Отправляем готовую секцию на страницу
        topicsContainer.appendChild(categorySection);
    });

    // Открытие модального окна
    topicsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn')) {
            const categoryTitle = e.target.getAttribute('data-category');
            const topicKey = e.target.getAttribute('data-topic');
            
            const category = aidCategories.find(c => c.title === categoryTitle);
            const topicData = category.topics[topicKey];

            modalTitle.textContent = topicData.title;
            modalSteps.innerHTML = '';

            topicData.steps.forEach(step => {
                const li = document.createElement('li');
                li.className = 'step-item';
                if(step.includes('КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО:')) {
                    li.innerHTML = step.replace('КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО:', '<strong style="color: var(--accent-red);">КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО:</strong>');
                } else if (step.includes('ОБЯЗАТЕЛЬНО')) {
                    li.innerHTML = step.replace('ОБЯЗАТЕЛЬНО', '<strong style="color: var(--accent-red);">ОБЯЗАТЕЛЬНО</strong>');
                } else {
                    li.textContent = step;
                }
                modalSteps.appendChild(li);
            });

            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; 
        }
    });

    // Закрытие модального окна
    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    };

    closeModalBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});