import os
import subprocess
import tempfile
from flask import Flask, render_template, request, send_file, jsonify, after_this_request

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/convert', methods=['POST'])
def convert():
    if 'file' not in request.files:
        return jsonify({'error': 'Nenhum arquivo enviado'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Nenhum arquivo selecionado'}), 400
        
    if not file.filename.endswith('.ts'):
        return jsonify({'error': 'Apenas arquivos .ts são permitidos'}), 400

    # Cria um diretório temporário para processar os arquivos
    temp_dir = tempfile.mkdtemp()
    input_path = os.path.join(temp_dir, file.filename)
    
    # Prepara o nome do arquivo de saída
    base_name = os.path.splitext(file.filename)[0]
    output_filename = f"{base_name}.mp4"
    output_path = os.path.join(temp_dir, output_filename)
    
    file.save(input_path)

    # Limpeza dos arquivos temporários após a resposta ser enviada
    @after_this_request
    def remove_file(response):
        try:
            if os.path.exists(input_path):
                os.remove(input_path)
            if os.path.exists(output_path):
                os.remove(output_path)
            if os.path.exists(temp_dir):
                os.rmdir(temp_dir)
        except Exception as error:
            app.logger.error("Erro ao limpar arquivos temporários", error)
        return response

    try:
        # Comando do ffmpeg. Usamos "-c copy" para apenas re-empacotar (muito mais rápido e sem perda de qualidade)
        command = ['ffmpeg', '-y', '-i', input_path, '-c', 'copy', output_path]
        
        # Executa o processo de forma síncrona
        process = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        if process.returncode != 0:
            app.logger.error(f"FFmpeg stderr: {process.stderr.decode()}")
            return jsonify({'error': 'Erro na conversão do vídeo pelo FFmpeg. Verifique os logs do servidor.'}), 500
            
        return send_file(output_path, as_attachment=True, download_name=output_filename)
        
    except FileNotFoundError:
        return jsonify({'error': 'O FFmpeg não está instalado no sistema. Por favor, instale-o.'}), 500
    except Exception as e:
        app.logger.error(f"Erro inesperado: {str(e)}")
        return jsonify({'error': 'Erro interno do servidor.'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
