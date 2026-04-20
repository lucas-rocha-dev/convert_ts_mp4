# Conversor de Vídeo (.ts para .mp4)

Uma aplicação web simples e moderna para converter arquivos de vídeo do formato `.ts` para `.mp4` instantaneamente e sem perda de qualidade. 

A interface possui um design moderno (Glassmorphism), suporte para arrastar e soltar (drag and drop) e feedback visual em tempo real. O backend é construído em Python com Flask e utiliza o **FFmpeg** para realizar a conversão (transmuxing) super rápida dos vídeos.

## ✨ Funcionalidades

- **Interface Moderna:** Design responsivo e atraente utilizando CSS Vanilla e Glassmorphism.
- **Drag and Drop:** Arraste seus arquivos `.ts` diretamente para a área de upload.
- **Conversão Rápida:** Utiliza o FFmpeg para re-empacotar o vídeo (`-c copy`) de `.ts` para `.mp4` sem recodificação, economizando tempo e mantendo a qualidade original.
- **Feedback em Tempo Real:** Animações de loading e mensagens de status (sucesso ou erro).

## 🚀 Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla).
- **Backend:** Python 3, Flask, Werkzeug.
- **Processamento de Vídeo:** FFmpeg.

## 🛠️ Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
- [Python 3.8+](https://www.python.org/downloads/)
- [FFmpeg](https://ffmpeg.org/download.html) (Necessário para a conversão de vídeo).

### Como instalar o FFmpeg no Linux (Ubuntu/Debian/Mint):
```bash
sudo apt update
sudo apt install ffmpeg
```

## ⚙️ Como Executar o Projeto Localmente

1. **Navegue até a pasta do projeto:**
   ```bash
   cd convert_ts_mp4
   ```

2. **Crie e ative um ambiente virtual (Recomendado):**
   ```bash
   # Criar o ambiente virtual (caso não tenha)
   python -m venv .venv

   # Ativar no Linux/macOS
   source .venv/bin/activate
   
   # Ativar no Windows (se aplicável)
   .venv\Scripts\activate
   ```

3. **Instale as dependências:**
   ```bash
   pip install -r requirements.txt
   # Ou se estiver usando o uv:
   uv pip install -r requirements.txt
   ```

4. **Inicie o servidor Flask:**
   ```bash
   python app.py
   ```

5. **Acesse a aplicação:**
   Abra o seu navegador e acesse [http://localhost:5000](http://localhost:5000).

## 📁 Estrutura do Projeto

```text
convert_ts_mp4/
├── app.py                  # Servidor backend (Flask) e lógica de conversão
├── requirements.txt        # Dependências do Python
├── static/
│   ├── script.js           # Lógica do frontend (Drag & drop, upload)
│   └── style.css           # Estilização da interface
└── templates/
    └── index.html          # Estrutura da página HTML
```

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir _issues_ ou enviar um _pull request_.

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usá-lo e modificá-lo.
