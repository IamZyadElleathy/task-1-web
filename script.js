document.addEventListener('DOMContentLoaded', function() {
    const addNewBtn = document.getElementById('addNewBtn');
    const tableBody = document.querySelector('#productTable tbody');

    addNewBtn.addEventListener('click', function() {
        const rowCount = tableBody.children.length;
        const newRow = document.createElement('tr');

        newRow.innerHTML = `
            <td>${rowCount + 1}</td>
            <td><img src="watch.svg" alt="Smart Watch"></td>
            <td>smart watch</td>
            <td>test@gmail.com</td>
            <td>apple</td>
            <td>
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">🗑️</button>
            </td>
        `;

        tableBody.appendChild(newRow);
        addButtonEventListeners(newRow);
    });

    function addButtonEventListeners(row) {
        const deleteBtn = row.querySelector('.delete-btn');

        deleteBtn.addEventListener('click', function() {
            row.remove();
            updateRowNumbers();
        });

        const editBtn = row.querySelector('.edit-btn');
        
        editBtn.replaceWith(editBtn.cloneNode(true));
        const newEditBtn = row.querySelector('.edit-btn');

        newEditBtn.addEventListener('click', function() {
            if (newEditBtn.classList.contains('save-mode')) {
                const newName = row.cells[2].querySelector('input').value;
                const newEmail = row.cells[3].querySelector('input').value;
                const newOwner = row.cells[4].querySelector('input').value;
                
                row.cells[2].textContent = newName;
                row.cells[3].textContent = newEmail;
                row.cells[4].textContent = newOwner;

                newEditBtn.textContent = '✏️';
                newEditBtn.classList.remove('save-mode');
            } else {
                const productName = row.cells[2].textContent;
                const email = row.cells[3].textContent;
                const owner = row.cells[4].textContent;
                
                row.cells[2].innerHTML = `<input type="text" class="edit-input" value="${productName}">`;
                row.cells[3].innerHTML = `<input type="email" class="edit-input" value="${email}">`;
                row.cells[4].innerHTML = `<input type="text" class="edit-input" value="${owner}">`;

                newEditBtn.textContent = '💾';
                newEditBtn.classList.add('save-mode');
            }
        });
    }

    function updateRowNumbers() {
        const rows = tableBody.querySelectorAll('tr');

        rows.forEach((row, index) => {
            row.cells[0].textContent = index + 1;
        });
    }

    const existingRows = tableBody.querySelectorAll('tr');
    existingRows.forEach(row => {
        addButtonEventListeners(row);
    });
});