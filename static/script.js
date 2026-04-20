document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('upload-form');
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('drop-zone');
    const fileInfo = document.getElementById('file-info');
    const fileNameDisplay = document.getElementById('file-name');
    const removeBtn = document.getElementById('remove-file');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = document.getElementById('loader');
    const statusMessage = document.getElementById('status-message');

    // Drag and Drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('dragover');
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });

    // File input change event
    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            
            // Check file extension
            if (!file.name.toLowerCase().endsWith('.ts')) {
                showStatus('Por favor, selecione apenas arquivos .ts', 'error');
                resetFileSelection();
                return;
            }

            // Assign file to input if dropped
            if (fileInput.files !== files) {
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                fileInput.files = dataTransfer.files;
            }

            fileNameDisplay.textContent = file.name;
            dropZone.style.display = 'none';
            fileInfo.classList.remove('hidden');
            submitBtn.disabled = false;
            hideStatus();
        }
    }

    removeBtn.addEventListener('click', resetFileSelection);

    function resetFileSelection() {
        fileInput.value = '';
        dropZone.style.display = 'block';
        fileInfo.classList.add('hidden');
        submitBtn.disabled = true;
    }

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        statusMessage.classList.remove('hidden');
    }

    function hideStatus() {
        statusMessage.classList.add('hidden');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!fileInput.files.length) return;

        const formData = new FormData();
        formData.append('file', fileInput.files[0]);

        // UI updates for loading
        btnText.style.display = 'none';
        loader.classList.remove('hidden');
        submitBtn.disabled = true;
        hideStatus();

        try {
            const response = await fetch('/convert', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                // Handle file download
                const blob = await response.blob();
                const downloadUrl = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = downloadUrl;
                
                // Get filename from header if possible, else default
                let filename = fileInput.files[0].name.replace('.ts', '.mp4');
                const contentDisposition = response.headers.get('Content-Disposition');
                if (contentDisposition) {
                    const match = contentDisposition.match(/filename="?([^"]+)"?/);
                    if (match) filename = match[1];
                }
                
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(downloadUrl);
                a.remove();

                showStatus('Conversão concluída com sucesso!', 'success');
                resetFileSelection();
            } else {
                const errorData = await response.json();
                showStatus(errorData.error || 'Erro na conversão', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showStatus('Erro de conexão com o servidor.', 'error');
        } finally {
            // Restore UI
            btnText.style.display = 'block';
            loader.classList.add('hidden');
            submitBtn.disabled = fileInput.files.length === 0;
        }
    });
});
